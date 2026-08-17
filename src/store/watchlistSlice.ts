import { PayloadAction, createSlice } from '@reduxjs/toolkit'

import { TmdbMedia } from '../types/tmdb'

const storageKey = 'netflix-clone-watchlist'

const readSavedItems = (): TmdbMedia[] => {
  try {
    const saved = window.localStorage.getItem(storageKey)
    return saved ? (JSON.parse(saved) as TmdbMedia[]) : []
  } catch {
    return []
  }
}

const watchlistSlice = createSlice({
  name: 'watchlist',
  initialState: { items: readSavedItems() },
  reducers: {
    toggleWatchlist: (state, action: PayloadAction<TmdbMedia>) => {
      const exists = state.items.some(
        (item) => item.id === action.payload.id && item.media_type === action.payload.media_type
      )
      state.items = exists
        ? state.items.filter(
            (item) =>
              item.id !== action.payload.id || item.media_type !== action.payload.media_type
          )
        : [action.payload, ...state.items]
    },
  },
})

export const { toggleWatchlist } = watchlistSlice.actions
export const persistWatchlist = (items: TmdbMedia[]) => {
  try {
    window.localStorage.setItem(storageKey, JSON.stringify(items))
  } catch {
    // Browsing still works when storage is unavailable.
  }
}

export default watchlistSlice.reducer
