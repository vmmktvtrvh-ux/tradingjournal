import React, { useEffect, useState } from 'react'
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from '@mui/material'
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import axios from 'axios'

const Analytics: React.FC = () => {
  const [strategies, setStrategies] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/analytics/strategy-performance')
        setStrategies(response.data)
        setLoading(false)
      } catch (error) {
        console.error('Error fetching analytics:', error)
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  if (loading) return <Typography>Loading...</Typography>

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8']

  return (
    <Box sx={{ py: 4 }}>
      <Typography variant="h4" sx={{ mb: 4, fontWeight: 'bold' }}>
        📈 Analytics & Performance
      </Typography>

      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2 }}>Strategy Performance</Typography>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={strategies}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="strategy" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="totalProfit" fill="#8884d8" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2 }}>Win Rate by Strategy</Typography>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={strategies}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={(entry) => `${entry.strategy}: ${entry.winRate}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="winRate"
                  >
                    {strategies.map((_, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Card>
        <CardContent>
          <Typography variant="h6" sx={{ mb: 2 }}>Strategy Details</Typography>
          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow sx={{ backgroundColor: '#2c2c2c' }}>
                  <TableCell>Strategy</TableCell>
                  <TableCell align="right">Total Trades</TableCell>
                  <TableCell align="right">Win Rate</TableCell>
                  <TableCell align="right">Total Profit</TableCell>
                  <TableCell align="right">Average R</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {strategies.map((strategy, index) => (
                  <TableRow key={index}>
                    <TableCell>{strategy.strategy}</TableCell>
                    <TableCell align="right">{strategy.totalTrades}</TableCell>
                    <TableCell align="right">{strategy.winRate}%</TableCell>
                    <TableCell align="right" sx={{ color: strategy.totalProfit > 0 ? '#4caf50' : '#f44336' }}>
                      ${strategy.totalProfit.toFixed(2)}
                    </TableCell>
                    <TableCell align="right">{strategy.averageR.toFixed(2)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>
    </Box>
  )
}

export default Analytics
