import { FormEvent, useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'

import { ContentGrid } from '../components/ContentRow'
import { EmptyNotice, ErrorNotice } from '../components/Feedback'
import { useDebounce } from '../hooks/useDebounce'
import { searchTitles } from '../services/tmdb'
import { TmdbMedia } from '../types/tmdb'

type SearchStatus = 'idle' | 'loading' | 'success' | 'error'

const Search = () => {
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const query = params.get('q') || ''
  const [input, setInput] = useState(query)
  const [results, setResults] = useState<TmdbMedia[]>([])
  const [status, setStatus] = useState<SearchStatus>('idle')
  const [error, setError] = useState('')
  const debouncedQuery = useDebounce(query.trim(), 350)

  useEffect(() => setInput(query), [query])

  useEffect(() => {
    let current = true
    if (!debouncedQuery) {
      setResults([])
      setStatus('idle')
      return () => {
        current = false
      }
    }

    setStatus('loading')
    setError('')
    searchTitles(debouncedQuery)
      .then((items) => {
        if (!current) return
        setResults(items)
        setStatus('success')
      })
      .catch((requestError: Error) => {
        if (!current) return
        setError(requestError.message)
        setStatus('error')
      })

    return () => {
      current = false
    }
  }, [debouncedQuery])

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const next = input.trim()
    navigate(next ? `/search?q=${encodeURIComponent(next)}` : '/search')
  }

  return (
    <div className='page-content search-page'>
      <div className='page-intro'>
        <p className='eyebrow'>Search the catalogue</p>
        <h1>What would you like to watch?</h1>
        <p>Look up movies and series by title. Results are supplied by TMDB.</p>
      </div>
      <form className='search-page__form' onSubmit={submit}>
        <label htmlFor='search-page-input'>Search titles</label>
        <div>
          <input
            id='search-page-input'
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder='Try a title, series, or film'
            autoComplete='off'
          />
          <button className='button button--primary' type='submit'>Search</button>
        </div>
      </form>
      {status === 'loading' && <p className='search-status' role='status'>Searching TMDB…</p>}
      {status === 'error' && <ErrorNotice title='Search is unavailable' message={error} onAction={() => navigate(`/search?q=${encodeURIComponent(query)}`)} />}
      {status === 'idle' && <EmptyNotice title='Start with a title' message='Enter a movie or series name above to see results.' />}
      {status === 'success' && results.length === 0 && <EmptyNotice title='No matching titles' message={`No films or series matched “${query}”. Try a shorter or different title.`} />}
      {status === 'success' && results.length > 0 && (
        <section aria-label={`Search results for ${query}`}>
          <div className='results-heading'>
            <h2>Results for “{query}”</h2>
            <span>{results.length} titles</span>
          </div>
          <ContentGrid items={results} />
        </section>
      )}
    </div>
  )
}

export default Search
