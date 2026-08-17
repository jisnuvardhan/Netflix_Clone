import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'

import { CatalogView, getCatalog } from '../services/tmdb'
import { MediaSection } from '../types/tmdb'

export type LoadStatus = 'idle' | 'loading' | 'succeeded' | 'failed'

interface CatalogState {
  sections: Record<CatalogView, MediaSection[]>
  status: Record<CatalogView, LoadStatus>
  errors: Partial<Record<CatalogView, string>>
}

const emptySections: Record<CatalogView, MediaSection[]> = {
  home: [],
  movies: [],
  tv: [],
}

const initialState: CatalogState = {
  sections: emptySections,
  status: { home: 'idle', movies: 'idle', tv: 'idle' },
  errors: {},
}

export const loadCatalog = createAsyncThunk<
  { view: CatalogView; sections: MediaSection[] },
  CatalogView,
  { rejectValue: string }
>('catalog/load', async (view, { rejectWithValue }) => {
  try {
    return { view, sections: await getCatalog(view) }
  } catch (error) {
    return rejectWithValue(
      error instanceof Error ? error.message : 'Unable to load this collection.'
    )
  }
})

const catalogSlice = createSlice({
  name: 'catalog',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(loadCatalog.pending, (state, action) => {
        state.status[action.meta.arg] = 'loading'
        delete state.errors[action.meta.arg]
      })
      .addCase(loadCatalog.fulfilled, (state, action) => {
        state.status[action.payload.view] = 'succeeded'
        state.sections[action.payload.view] = action.payload.sections
      })
      .addCase(loadCatalog.rejected, (state, action) => {
        state.status[action.meta.arg] = 'failed'
        state.errors[action.meta.arg] = action.payload || 'Unable to load this collection.'
      })
  },
})

export default catalogSlice.reducer
