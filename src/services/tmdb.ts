import axios, { AxiosError } from 'axios'

import { MediaSection, MediaType, TmdbDetails, TmdbMedia } from '../types/tmdb'

const client = axios.create({
  baseURL: 'https://api.themoviedb.org/3',
  timeout: 12000,
})

const apiKey = process.env.API_KEY || ''

interface TmdbListResponse {
  results: TmdbMedia[]
}

interface TmdbVideosResponse {
  results: Array<{ key: string; site: string; type: string; official: boolean }>
}

export type CatalogView = 'home' | 'movies' | 'tv'

type SectionConfig = Omit<MediaSection, 'items'> & {
  path: string
  params?: Record<string, string | number>
  mediaType: MediaType
}

const sections: Record<CatalogView, SectionConfig[]> = {
  home: [
    {
      id: 'trending',
      title: 'Trending this week',
      description: 'What audiences are discovering right now.',
      path: '/trending/all/week',
      mediaType: 'movie',
    },
    {
      id: 'popular-movies',
      title: 'Popular movies',
      description: 'Big-screen stories worth adding to your queue.',
      path: '/movie/popular',
      mediaType: 'movie',
    },
    {
      id: 'popular-series',
      title: 'Popular series',
      description: 'Episodic picks for your next binge.',
      path: '/tv/popular',
      mediaType: 'tv',
    },
    {
      id: 'top-rated',
      title: 'Top rated',
      description: 'Highly rated titles across film and television.',
      path: '/movie/top_rated',
      mediaType: 'movie',
    },
  ],
  movies: [
    {
      id: 'now-playing',
      title: 'Now playing',
      description: 'Current theatrical releases.',
      path: '/movie/now_playing',
      mediaType: 'movie',
    },
    {
      id: 'action',
      title: 'Action & adventure',
      description: 'High-energy movie picks.',
      path: '/discover/movie',
      params: { with_genres: 28 },
      mediaType: 'movie',
    },
    {
      id: 'comedy',
      title: 'Comedy',
      description: 'Lighter stories and sharp wit.',
      path: '/discover/movie',
      params: { with_genres: 35 },
      mediaType: 'movie',
    },
    {
      id: 'documentary',
      title: 'Documentaries',
      description: 'Real stories and fresh perspectives.',
      path: '/discover/movie',
      params: { with_genres: 99 },
      mediaType: 'movie',
    },
  ],
  tv: [
    {
      id: 'airing-today',
      title: 'Airing today',
      description: 'Series with new episodes today.',
      path: '/tv/airing_today',
      mediaType: 'tv',
    },
    {
      id: 'drama-series',
      title: 'Drama',
      description: 'Character-driven series to settle into.',
      path: '/discover/tv',
      params: { with_genres: 18 },
      mediaType: 'tv',
    },
    {
      id: 'crime-series',
      title: 'Mystery & crime',
      description: 'Cases, clues, and late-night cliffhangers.',
      path: '/discover/tv',
      params: { with_genres: 80 },
      mediaType: 'tv',
    },
    {
      id: 'animation-series',
      title: 'Animation',
      description: 'Stylized worlds for every kind of viewer.',
      path: '/discover/tv',
      params: { with_genres: 16 },
      mediaType: 'tv',
    },
  ],
}

const ensureKey = () => {
  if (!apiKey) {
    throw new Error('Add your TMDB API key to a local .env file to load titles.')
  }
}

const messageFrom = (error: unknown): string => {
  if (axios.isAxiosError(error)) {
    const status = (error as AxiosError).response?.status
    if (status === 401 || status === 403) return 'TMDB rejected the API key. Check your local .env file.'
    if (status === 429) return 'TMDB is rate-limiting requests. Please try again shortly.'
    if (!error.response) return 'Unable to reach TMDB. Check your connection and try again.'
  }

  return error instanceof Error ? error.message : 'Something went wrong while loading content.'
}

const request = async <T>(
  path: string,
  params: Record<string, string | number> = {}
): Promise<T> => {
  ensureKey()
  const response = await client.get<T>(path, {
    params: { api_key: apiKey, language: 'en-US', ...params },
  })
  return response.data
}

export const getCatalog = async (view: CatalogView): Promise<MediaSection[]> => {
  try {
    return await Promise.all(
      sections[view].map(async ({ path, params, mediaType, ...section }) => {
        const data = await request<TmdbListResponse>(path, params)
        return {
          ...section,
          items: data.results.map((item) => ({ ...item, media_type: item.media_type || mediaType })),
        }
      })
    )
  } catch (error) {
    throw new Error(messageFrom(error))
  }
}

export const searchTitles = async (query: string): Promise<TmdbMedia[]> => {
  try {
    const data = await request<TmdbListResponse>('/search/multi', {
      query,
      include_adult: 'false',
    })
    return data.results.filter(
      (item) => item.media_type === 'movie' || item.media_type === 'tv'
    )
  } catch (error) {
    throw new Error(messageFrom(error))
  }
}

export const getTitleDetails = async (
  mediaType: MediaType,
  id: string
): Promise<{ details: TmdbDetails; trailerKey?: string }> => {
  try {
    const [details, videos] = await Promise.all([
      request<TmdbDetails>(`/${mediaType}/${id}`),
      request<TmdbVideosResponse>(`/${mediaType}/${id}/videos`),
    ])
    const trailer = videos.results.find(
      (video) => video.site === 'YouTube' && video.type === 'Trailer'
    )
    return { details: { ...details, media_type: mediaType }, trailerKey: trailer?.key }
  } catch (error) {
    throw new Error(messageFrom(error))
  }
}
