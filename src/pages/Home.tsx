import { Link } from 'react-router-dom'

import ContentRow from '../components/ContentRow'
import { ErrorNotice, LoadingRows } from '../components/Feedback'
import { useAppDispatch, useAppSelector } from '../store'
import { loadCatalog } from '../store/catalogSlice'
import { backdropUrl, mediaTypeFor, titleFor } from '../types/tmdb'
import { useEffect } from 'react'

const Home = () => {
  const dispatch = useAppDispatch()
  const { sections, status, errors } = useAppSelector((state) => state.catalog)
  const hero = sections.home[0]?.items[0]

  useEffect(() => {
    if (status.home === 'idle') dispatch(loadCatalog('home'))
  }, [dispatch, status.home])

  if (status.home === 'failed') {
    return <ErrorNotice title='Your discovery feed is unavailable' message={errors.home || ''} onAction={() => dispatch(loadCatalog('home'))} />
  }

  return (
    <>
      <section className='hero' style={hero ? { backgroundImage: `url(${backdropUrl(hero.backdrop_path)})` } : undefined}>
        <div className='hero__overlay' />
        <div className='hero__content'>
          <p className='eyebrow'>Film & series discovery</p>
          <h1>{hero ? titleFor(hero) : 'Find your next great watch.'}</h1>
          <p>
            {hero?.overview || 'Explore films and series through a focused, responsive streaming discovery experience.'}
          </p>
          {hero && (
            <Link className='button button--primary' to={`/title/${mediaTypeFor(hero)}/${hero.id}`}>
              Explore title <span aria-hidden='true'>→</span>
            </Link>
          )}
        </div>
      </section>
      <div className='page-content page-content--overlap'>
        {status.home === 'loading' ? <LoadingRows /> : sections.home.map((section) => <ContentRow key={section.id} section={section} />)}
      </div>
    </>
  )
}

export default Home
