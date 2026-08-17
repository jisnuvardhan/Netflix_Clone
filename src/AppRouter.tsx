import { BrowserRouter, Route, Routes } from 'react-router-dom'

import AppShell from './components/AppShell'
import CatalogPage from './pages/CatalogPage'
import DetailsPage from './pages/DetailsPage'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import Search from './pages/Search'
import Watchlist from './pages/Watchlist'

const AppRouter = () => (
  <BrowserRouter>
    <Routes>
      <Route path='/' element={<AppShell />}>
        <Route index element={<Home />} />
        <Route path='movies' element={<CatalogPage view='movies' />} />
        <Route path='shows' element={<CatalogPage view='tv' />} />
        <Route path='search' element={<Search />} />
        <Route path='watchlist' element={<Watchlist />} />
        <Route path='title/:mediaType/:id' element={<DetailsPage />} />
        <Route path='*' element={<NotFound />} />
      </Route>
    </Routes>
  </BrowserRouter>
)

export default AppRouter
