import React, { useState } from 'react'
import {
  Box,
  Card,
  CardContent,
  Button,
  TextField,
  Grid,
  Typography,
  MenuItem,
  Alert,
  CircularProgress,
} from '@mui/material'
import { useDispatch, useSelector } from 'react-redux'
import { addTrade } from '../store/slices/tradesSlice'
import { RootState } from '../store'

const TradeEntry: React.FC = () => {
  const dispatch = useDispatch()
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [formData, setFormData] = useState({
    id: Math.random().toString(),
    date: new Date().toISOString().split('T')[0],
    time: '',
    instrument: 'MNQ',
    direction: 'Long',
    contracts: 1,
    entryPrice: 0,
    exitPrice: 0,
    stopLoss: 0,
    takeProfit: 0,
    strategy: 'Liquidity Sweep',
    confidence: 5,
    stressLevel: 5,
    emotionBefore: 'Neutral',
    notes: '',
    netPnL: 0,
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | { name?: string; value: unknown }>) => {
    const { name, value } = e.target as any
    setFormData(prev => ({
      ...prev,
      [name]: name === 'contracts' || name === 'confidence' || name === 'stressLevel' || name === 'entryPrice' || name === 'exitPrice' 
        ? parseFloat(value) 
        : value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      // Calculate P&L
      const direction = formData.direction === 'Long' ? 1 : -1
      const pnl = direction * (formData.exitPrice - formData.entryPrice) * formData.contracts * 100

      const tradeData = {
        ...formData,
        id: Math.random().toString(),
        netPnL: pnl,
      }

      // Save to Redux (which persists in local storage)
      dispatch(addTrade(tradeData))
      
      setSuccess(true)
      setFormData({
        id: Math.random().toString(),
        date: new Date().toISOString().split('T')[0],
        time: '',
        instrument: 'MNQ',
        direction: 'Long',
        contracts: 1,
        entryPrice: 0,
        exitPrice: 0,
        stopLoss: 0,
        takeProfit: 0,
        strategy: 'Liquidity Sweep',
        confidence: 5,
        stressLevel: 5,
        emotionBefore: 'Neutral',
        notes: '',
        netPnL: 0,
      })
      
      setTimeout(() => setSuccess(false), 3000)
    } catch (error) {
      console.error('Error submitting trade:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Box sx={{ py: 4 }}>
      <Typography variant="h4" sx={{ mb: 4, fontWeight: 'bold' }}>
        ✏️ Enter Trade
      </Typography>

      {success && <Alert severity="success" sx={{ mb: 3 }}>✅ Trade saved to your phone!</Alert>}

      <Card>
        <CardContent>
          <form onSubmit={handleSubmit}>
            <Grid container spacing={3}>
              {/* Trade Details */}
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Date"
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Time"
                  type="time"
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  select
                  fullWidth
                  label="Instrument"
                  name="instrument"
                  value={formData.instrument}
                  onChange={handleChange}
                >
                  {['MNQ', 'NQ', 'ES', 'MES'].map(inst => (
                    <MenuItem key={inst} value={inst}>{inst}</MenuItem>
                  ))}
                </TextField>
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  select
                  fullWidth
                  label="Direction"
                  name="direction"
                  value={formData.direction}
                  onChange={handleChange}
                >
                  <MenuItem value="Long">Long</MenuItem>
                  <MenuItem value="Short">Short</MenuItem>
                </TextField>
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Contracts"
                  type="number"
                  name="contracts"
                  value={formData.contracts}
                  onChange={handleChange}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  select
                  fullWidth
                  label="Strategy"
                  name="strategy"
                  value={formData.strategy}
                  onChange={handleChange}
                >
                  {['Liquidity Sweep', 'Fair Value Gap', 'Opening Range Breakout', 'VWAP Bounce', 'EMA Pullback'].map(s => (
                    <MenuItem key={s} value={s}>{s}</MenuItem>
                  ))}
                </TextField>
              </Grid>

              {/* Price Levels */}
              <Grid item xs={12}>
                <Typography variant="h6" sx={{ mt: 2, mb: 1 }}>Price Levels</Typography>
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Entry Price"
                  type="number"
                  inputProps={{ step: '0.01' }}
                  name="entryPrice"
                  value={formData.entryPrice}
                  onChange={handleChange}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Exit Price"
                  type="number"
                  inputProps={{ step: '0.01' }}
                  name="exitPrice"
                  value={formData.exitPrice}
                  onChange={handleChange}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Stop Loss"
                  type="number"
                  inputProps={{ step: '0.01' }}
                  name="stopLoss"
                  value={formData.stopLoss}
                  onChange={handleChange}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Take Profit"
                  type="number"
                  inputProps={{ step: '0.01' }}
                  name="takeProfit"
                  value={formData.takeProfit}
                  onChange={handleChange}
                />
              </Grid>

              {/* Psychology */}
              <Grid item xs={12}>
                <Typography variant="h6" sx={{ mt: 2, mb: 1 }}>Psychology</Typography>
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Confidence (1-10)"
                  type="number"
                  inputProps={{ min: 1, max: 10 }}
                  name="confidence"
                  value={formData.confidence}
                  onChange={handleChange}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Stress Level (1-10)"
                  type="number"
                  inputProps={{ min: 1, max: 10 }}
                  name="stressLevel"
                  value={formData.stressLevel}
                  onChange={handleChange}
                />
              </Grid>

              <Grid item xs={12}>
                <TextField
                  select
                  fullWidth
                  label="Emotion Before"
                  name="emotionBefore"
                  value={formData.emotionBefore}
                  onChange={handleChange}
                >
                  {['Neutral', 'Confident', 'Anxious', 'Excited', 'Frustrated'].map(e => (
                    <MenuItem key={e} value={e}>{e}</MenuItem>
                  ))}
                </TextField>
              </Grid>

              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Notes"
                  multiline
                  rows={4}
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                />
              </Grid>

              <Grid item xs={12}>
                <Button
                  fullWidth
                  variant="contained"
                  color="primary"
                  type="submit"
                  disabled={loading}
                  size="large"
                >
                  {loading ? <CircularProgress size={24} /> : '💾 Save Trade'}
                </Button>
              </Grid>
            </Grid>
          </form>
        </CardContent>
      </Card>
    </Box>
  )
}

export default TradeEntry
