import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'

import { ErrorNotice } from '../components/Feedback'
import { getTitleDetails } from '../services/tmdb'
import { useAppDispatch, useAppSelector } from '../store'
import { toggleWatchlist } from '../store/watchlistSlice'
import { MediaType, TmdbDetails, backdropUrl, titleFor, yearFor } from '../types/tmdb'

type DetailStatus = 'loading' | 'success' | 'error'

const DetailsPage = () => {
  const { mediaType, id } = useParams()
  const validType: MediaType | undefined = mediaType === 'movie' || mediaType === 'tv' ? mediaType : undefined
  const dispatch = useAppDispatch()
  const saved = useAppSelector((state) => state.watchlist.items)
  const [details, setDetails] = useState<TmdbDetails>()
  const [trailerKey, setTrailerKey] = useState<string>()
  const [status, setStatus] = useState<DetailStatus>('loading')
  const [error, setError] = useState('')

  const load = () => {
    if (!validType || !id) return
    setStatus('loading')
    getTitleDetails(validType, id)
      .then((result) => {
        setDetails(result.details)
        setTrailerKey(result.trailerKey)
        setStatus('success')
      })
      .catch((requestError: Error) => {
        setError(requestError.message)
        setStatus('error')
      })
  }

  useEffect(() => {
    load()
  }, [id, validType])

  if (!validType || !id) {
    return <ErrorNotice title='That title cannot be opened' message='The title type or identifier is invalid.' />
  }

  if (status === 'loading') {
    return <div className='detail-loading' role='status'>Loading title details…</div>
  }

  if (status === 'error' || !details) {
    return <ErrorNotice title='Title details are unavailable' message={error} onAction={load} />
  }

  const isSaved = saved.some((item) => item.id === details.id && item.media_type === validType)
  const runtime = details.runtime || details.episode_run_time?.[0]
  const backdrop = backdropUrl(details.backdrop_path)

  return (
    <article className='detail-page'>
      <div className='detail-page__backdrop' style={backdrop ? { backgroundImage: `url(${backdrop})` } : undefined} />
      <div className='detail-page__gradient' />
      <div className='detail-page__content'>
        <Link className='back-link' to='/'>← Back to discovery</Link>
        <p className='eyebrow'>{validType === 'movie' ? 'Film' : 'Series'} · {yearFor(details)}</p>
        <h1>{titleFor(details)}</h1>
        {details.tagline && <p className='detail-page__tagline'>{details.tagline}</p>}
        <div className='detail-page__facts'>
          {details.vote_average ? <span>{details.vote_average.toFixed(1)} / 10 TMDB</span> : null}
          {runtime ? <span>{runtime} min</span> : null}
          {details.number_of_seasons ? <span>{details.number_of_seasons} seasons</span> : null}
        </div>
        <p className='detail-page__overview'>{details.overview || 'No overview is available for this title.'}</p>
        {details.genres && details.genres.length > 0 && (
          <div className='genre-list' aria-label='Genres'>
            {details.genres.map((genre) => <span key={genre.id}>{genre.name}</span>)}
          </div>
        )}
        <button
          className={`button ${isSaved ? 'button--secondary' : 'button--primary'}`}
          type='button'
          onClick={() => dispatch(toggleWatchlist({ ...details, media_type: validType }))}
          aria-pressed={isSaved}
        >
          {isSaved ? '✓ In my list' : '+ Add to my list'}
        </button>
      </div>
      <section className='trailer-section' aria-labelledby='trailer-heading'>
        <div>
          <p className='eyebrow'>Preview</p>
          <h2 id='trailer-heading'>Trailer</h2>
        </div>
        {trailerKey ? (
          <div className='trailer-frame'>
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${trailerKey}`}
              title={`${titleFor(details)} trailer`}
              allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture'
              allowFullScreen
            />
          </div>
        ) : (
          <p className='trailer-unavailable'>TMDB does not currently provide a YouTube trailer for this title.</p>
        )}
      </section>
    </article>
  )
}

export default DetailsPage
