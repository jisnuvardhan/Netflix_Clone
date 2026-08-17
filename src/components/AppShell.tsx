import { FormEvent, useEffect, useState } from 'react'
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'

import { useAppSelector } from '../store'

const navItems = [
  { to: '/', label: 'Discover', end: true },
  { to: '/movies', label: 'Movies' },
  { to: '/shows', label: 'Series' },
]

const AppShell = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const savedCount = useAppSelector((state) => state.watchlist.items.length)
  const [menuOpen, setMenuOpen] = useState(false)
  const [query, setQuery] = useState('')

  useEffect(() => {
    const nextQuery = new URLSearchParams(location.search).get('q') || ''
    setQuery(nextQuery)
    setMenuOpen(false)
  }, [location.pathname, location.search])

  const submitSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const trimmed = query.trim()
    if (trimmed) navigate(`/search?q=${encodeURIComponent(trimmed)}`)
  }

  return (
    <div className='app-shell'>
      <a className='skip-link' href='#main-content'>
        Skip to content
      </a>
      <header className='site-header'>
        <div className='site-header__inner'>
          <NavLink className='brand' to='/' aria-label='NETFLIX'>
            <span className='brand__mark' aria-hidden='true'>
              C
            </span>
            <span>NETFLIX</span>
          </NavLink>
          <button
            className='menu-button'
            type='button'
            aria-expanded={menuOpen}
            aria-controls='primary-navigation'
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className='sr-only'>Toggle navigation</span>
            <span aria-hidden='true'>☰</span>
          </button>
          <div className={`header-tools ${menuOpen ? 'header-tools--open' : ''}`}>
            <nav id='primary-navigation' className='primary-nav' aria-label='Primary navigation'>
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  className={({ isActive }) => `nav-link ${isActive ? 'nav-link--active' : ''}`}
                  end={item.end}
                  to={item.to}
                >
                  {item.label}
                </NavLink>
              ))}
              <NavLink
                className={({ isActive }) => `nav-link ${isActive ? 'nav-link--active' : ''}`}
                to='/watchlist'
              >
                My list{savedCount ? ` (${savedCount})` : ''}
              </NavLink>
            </nav>
            <form className='search-form' role='search' onSubmit={submitSearch}>
              <label className='sr-only' htmlFor='site-search'>
                Search titles
              </label>
              <input
                id='site-search'
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder='Search titles'
                type='search'
              />
              <button type='submit' aria-label='Search titles'>⌕</button>
            </form>
          </div>
        </div>
      </header>
      <main id='main-content'>
        <Outlet />
      </main>
      <footer className='site-footer'>
        <span> NETFLIX Designed and adapted by JV</span>
        <span>
          This product uses the TMDB API but is not endorsed or certified by TMDB.
        </span>
      </footer>
    </div>
  )
}

export default AppShell
