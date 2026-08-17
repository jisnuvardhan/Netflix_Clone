export type MediaType = 'movie' | 'tv'

export interface TmdbMedia {
  id: number
  media_type?: MediaType
  title?: string
  name?: string
  original_title?: string
  original_name?: string
  overview?: string
  poster_path?: string | null
  backdrop_path?: string | null
  release_date?: string
  first_air_date?: string
  vote_average?: number
  genre_ids?: number[]
}

export interface TmdbDetails extends TmdbMedia {
  runtime?: number
  episode_run_time?: number[]
  number_of_seasons?: number
  genres?: Array<{ id: number; name: string }>
  tagline?: string
}

export interface MediaSection {
  id: string
  title: string
  description: string
  items: TmdbMedia[]
}

export const titleFor = (item: TmdbMedia): string =>
  item.title || item.name || item.original_title || item.original_name || 'Untitled'

export const mediaTypeFor = (item: TmdbMedia): MediaType =>
  item.media_type === 'tv' || (!item.title && item.name) ? 'tv' : 'movie'

export const yearFor = (item: TmdbMedia): string => {
  const date = item.release_date || item.first_air_date
  return date ? date.slice(0, 4) : '—'
}

const imageBase = 'https://image.tmdb.org/t/p/'

export const posterUrl = (path?: string | null, size = 'w500'): string | null =>
  path ? `${imageBase}${size}${path}` : null

export const backdropUrl = (
  path?: string | null,
  size = 'w1280'
): string | null => (path ? `${imageBase}${size}${path}` : null)
