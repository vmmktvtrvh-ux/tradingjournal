import { createSlice } from '@reduxjs/toolkit'

interface Evaluation {
  id: string
  mode: string
  status: string
  currentBalance: number
  profitTarget: number
}

interface EvaluationState {
  evaluation: Evaluation | null
  loading: boolean
}

const initialState: EvaluationState = {
  evaluation: null,
  loading: false,
}

const evaluationSlice = createSlice({
  name: 'evaluation',
  initialState,
  reducers: {
    setEvaluation: (state, action) => {
      state.evaluation = action.payload
    },
    setLoading: (state, action) => {
      state.loading = action.payload
    },
  },
})

export const { setEvaluation, setLoading } = evaluationSlice.actions
export default evaluationSlice.reducer
