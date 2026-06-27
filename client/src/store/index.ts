import { configureStore } from '@reduxjs/toolkit'
import tradesReducer from './slices/tradesSlice'
import evaluationReducer from './slices/evaluationSlice'

export const store = configureStore({
  reducer: {
    trades: tradesReducer,
    evaluation: evaluationReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

export default store
