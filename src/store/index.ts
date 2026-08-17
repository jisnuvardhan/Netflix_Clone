import { configureStore } from '@reduxjs/toolkit'
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux'

import catalogReducer from './catalogSlice'
import watchlistReducer, { persistWatchlist } from './watchlistSlice'

export const store = configureStore({
  reducer: {
    catalog: catalogReducer,
    watchlist: watchlistReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
export const useAppDispatch = () => useDispatch<AppDispatch>()
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector

store.subscribe(() => persistWatchlist(store.getState().watchlist.items))
