import { createSlice } from '@reduxjs/toolkit'

interface Trade {
  id: string
  date: string
  instrument: string
  direction: string
  entryPrice: number
  exitPrice: number
  netPnL: number
}

interface TradesState {
  trades: Trade[]
  loading: boolean
}

const initialState: TradesState = {
  trades: [],
  loading: false,
}

const tradesSlice = createSlice({
  name: 'trades',
  initialState,
  reducers: {
    setTrades: (state, action) => {
      state.trades = action.payload
    },
    addTrade: (state, action) => {
      state.trades.push(action.payload)
    },
    setLoading: (state, action) => {
      state.loading = action.payload
    },
  },
})

export const { setTrades, addTrade, setLoading } = tradesSlice.actions
export default tradesSlice.reducer
