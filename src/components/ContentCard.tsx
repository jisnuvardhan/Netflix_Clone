import { Link } from 'react-router-dom'

import { useAppDispatch, useAppSelector } from '../store'
import { toggleWatchlist } from '../store/watchlistSlice'
import { TmdbMedia, mediaTypeFor, posterUrl, titleFor, yearFor } from '../types/tmdb'

interface ContentCardProps {
  item: TmdbMedia
}

const ContentCard = ({ item }: ContentCardProps) => {
  const dispatch = useAppDispatch()
  const mediaType = mediaTypeFor(item)
  const inWatchlist = useAppSelector((state) =>
    state.watchlist.items.some(
      (saved) => saved.id === item.id && saved.media_type === mediaType
    )
  )
  const image = posterUrl(item.poster_path)
  const name = titleFor(item)

  const toggle = () =>
    dispatch(toggleWatchlist({ ...item, media_type: mediaType }))

  return (
    <article className='content-card'>
      <Link
        className='content-card__link'
        to={`/title/${mediaType}/${item.id}`}
        aria-label={`Open details for ${name}`}
      >
        {image ? (
          <img className='content-card__poster' src={image} alt='' loading='lazy' />
        ) : (
          <div className='content-card__placeholder' aria-hidden='true'>
            <span>{name.slice(0, 1)}</span>
          </div>
        )}
        <div className='content-card__shade' />
        <div className='content-card__meta'>
          <h3>{name}</h3>
          <span>{mediaType === 'movie' ? 'Film' : 'Series'} · {yearFor(item)}</span>
        </div>
      </Link>
      <button
        className={`save-button ${inWatchlist ? 'save-button--saved' : ''}`}
        type='button'
        onClick={toggle}
        aria-pressed={inWatchlist}
        aria-label={`${inWatchlist ? 'Remove' : 'Add'} ${name} ${inWatchlist ? 'from' : 'to'} my list`}
      >
        {inWatchlist ? '✓' : '+'}
      </button>
    </article>
  )
}

export default ContentCard
