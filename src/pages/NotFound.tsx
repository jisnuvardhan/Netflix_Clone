import { Link } from 'react-router-dom'

const NotFound = () => {
  return (
    <div className='not-found'>
      <p className='eyebrow'>404</p>
      <h1>That page is off the reel.</h1>
      <p>Try returning to discovery to find something worth watching.</p>
      <Link className='button button--primary' to='/'>Return home</Link>
    </div>
  )
}

export default NotFound
