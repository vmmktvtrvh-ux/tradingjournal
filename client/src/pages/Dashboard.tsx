import React, { useState, useEffect } from 'react'
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  LinearProgress,
  Alert,
  Button,
} from '@mui/material'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { useSelector } from 'react-redux'
import { RootState } from '../store'

const Dashboard: React.FC = () => {
  const trades = useSelector((state: RootState) => state.trades.trades)
  const [stats, setStats] = useState<any>(null)

  useEffect(() => {
    // Calculate stats from trades stored in Redux
    if (trades.length > 0) {
      const winningTrades = trades.filter((t: any) => t.netPnL > 0).length
      const losingTrades = trades.filter((t: any) => t.netPnL < 0).length
      const totalProfit = trades.reduce((sum: number, t: any) => sum + (t.netPnL || 0), 0)

      setStats({
        totalTrades: trades.length,
        winningTrades,
        losingTrades,
        breakEvenTrades: trades.length - winningTrades - losingTrades,
        winRate: ((winningTrades / trades.length) * 100).toFixed(2),
        totalProfit: totalProfit.toFixed(2),
        averageWin: winningTrades > 0
          ? (trades.filter((t: any) => t.netPnL > 0).reduce((sum: number, t: any) => sum + (t.netPnL || 0), 0) / winningTrades).toFixed(2)
          : 0,
        profitFactor: losingTrades > 0
          ? (trades.filter((t: any) => t.netPnL > 0).reduce((sum: number, t: any) => sum + (t.netPnL || 0), 0) /
            Math.abs(trades.filter((t: any) => t.netPnL < 0).reduce((sum: number, t: any) => sum + (t.netPnL || 0), 0))).toFixed(2)
          : 0,
      })
    }
  }, [trades])

  const mockEquityData = [
    { day: 'Mon', balance: 50000 },
    { day: 'Tue', balance: 51200 },
    { day: 'Wed', balance: 50800 },
    { day: 'Thu', balance: 52500 },
    { day: 'Fri', balance: 53200 },
  ]

  return (
    <Box sx={{ py: 4 }}>
      <Typography variant="h4" sx={{ mb: 4, fontWeight: 'bold' }}>
        📊 Trading Dashboard
      </Typography>

      {!stats ? (
        <Alert severity="info">No trades yet. Go to Trade Entry to add your first trade!</Alert>
      ) : (
        <>
          {/* Key Metrics */}
          <Grid container spacing={3} sx={{ mb: 4 }}>
            <Grid item xs={12} sm={6} md={3}>
              <Card>
                <CardContent>
                  <Typography color="textSecondary" gutterBottom>
                    Win Rate
                  </Typography>
                  <Typography variant="h5">{stats.winRate}%</Typography>
                  <LinearProgress variant="determinate" value={parseFloat(stats.winRate)} sx={{ mt: 2 }} />
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} sm={6} md={3}>
              <Card>
                <CardContent>
                  <Typography color="textSecondary" gutterBottom>
                    Total Trades
                  </Typography>
                  <Typography variant="h5">{stats.totalTrades}</Typography>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} sm={6} md={3}>
              <Card>
                <CardContent>
                  <Typography color="textSecondary" gutterBottom>
                    Total Profit
                  </Typography>
                  <Typography variant="h5" sx={{ color: stats.totalProfit > 0 ? '#4caf50' : '#f44336' }}>
                    ${stats.totalProfit}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} sm={6} md={3}>
              <Card>
                <CardContent>
                  <Typography color="textSecondary" gutterBottom>
                    Profit Factor
                  </Typography>
                  <Typography variant="h5">{stats.profitFactor}</Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>

          {/* Charts */}
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <Card>
                <CardContent>
                  <Typography variant="h6" sx={{ mb: 2 }}>Equity Curve</Typography>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={mockEquityData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="day" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Line type="monotone" dataKey="balance" stroke="#8884d8" />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} md={6}>
              <Card>
                <CardContent>
                  <Typography variant="h6" sx={{ mb: 2 }}>Win/Loss Distribution</Typography>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart
                      data={[
                        { name: 'Wins', value: stats.winningTrades },
                        { name: 'Losses', value: stats.losingTrades },
                        { name: 'BE', value: stats.breakEvenTrades },
                      ]}
                    >
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="value" fill="#82ca9d" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </>
      )}
    </Box>
  )
}

export default Dashboard
