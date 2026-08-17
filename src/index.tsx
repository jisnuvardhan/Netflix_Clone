import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'

import AppRouter from './AppRouter'
import { store } from './store'
import './styles.css'

const element = document.getElementById('app')

if (!element) throw new Error('The application root was not found.')

createRoot(element).render(
  <StrictMode>
    <Provider store={store}>
      <AppRouter />
    </Provider>
  </StrictMode>
)
