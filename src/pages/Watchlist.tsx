import { useNavigate } from 'react-router-dom'

import { ContentGrid } from '../components/ContentRow'
import { EmptyNotice } from '../components/Feedback'
import { useAppSelector } from '../store'

const Watchlist = () => {
  const navigate = useNavigate()
  const items = useAppSelector((state) => state.watchlist.items)

  return (
    <div className='page-content watchlist-page'>
      <div className='page-intro'>
        <p className='eyebrow'>Saved locally</p>
        <h1>My list</h1>
        <p>Your selections stay in this browser. No account or sign-in is required.</p>
      </div>
      {items.length ? <ContentGrid items={items} /> : <EmptyNotice title='Your list is clear' message='Save a film or series from any card to keep it handy here.' actionLabel='Browse titles' onAction={() => navigate('/')} />}
    </div>
  )
}

export default Watchlist
