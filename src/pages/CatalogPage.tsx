import { useEffect } from 'react'

import ContentRow from '../components/ContentRow'
import { ErrorNotice, LoadingRows } from '../components/Feedback'
import { useAppDispatch, useAppSelector } from '../store'
import { loadCatalog } from '../store/catalogSlice'
import { CatalogView } from '../services/tmdb'

const copy: Record<Exclude<CatalogView, 'home'>, { title: string; description: string }> = {
  movies: {
    title: 'Movies, in every mood',
    description: 'Browse current releases, energetic adventures, comedies, and documentary stories from TMDB.',
  },
  tv: {
    title: 'Series for your queue',
    description: 'Explore new episodes and television genres built for the long watch.',
  },
}

const CatalogPage = ({ view }: { view: Exclude<CatalogView, 'home'> }) => {
  const dispatch = useAppDispatch()
  const { sections, status, errors } = useAppSelector((state) => state.catalog)

  useEffect(() => {
    if (status[view] === 'idle') dispatch(loadCatalog(view))
  }, [dispatch, status, view])

  return (
    <div className='page-content catalog-page'>
      <div className='page-intro'>
        <p className='eyebrow'>{view === 'movies' ? 'Cinema catalogue' : 'Television catalogue'}</p>
        <h1>{copy[view].title}</h1>
        <p>{copy[view].description}</p>
      </div>
      {status[view] === 'failed' ? (
        <ErrorNotice title='This catalogue is unavailable' message={errors[view] || ''} onAction={() => dispatch(loadCatalog(view))} />
      ) : status[view] === 'loading' ? (
        <LoadingRows />
      ) : (
        sections[view].map((section) => <ContentRow key={section.id} section={section} />)
      )}
    </div>
  )
}

export default CatalogPage
