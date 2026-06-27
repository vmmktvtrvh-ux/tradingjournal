import React, { useEffect, useState } from 'react'
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Chip,
  LinearProgress,
  List,
  ListItem,
  ListItemText,
  Button,
  CircularProgress,
} from '@mui/material'
import axios from 'axios'

const AICoach: React.FC = () => {
  const [report, setReport] = useState<any>(null)
  const [loading, setLoading] = useState(false)

  const generateReport = async () => {
    setLoading(true)
    try {
      const response = await axios.post('http://localhost:5000/api/ai-coach/report', { period: 'daily' })
      setReport(response.data)
    } catch (error) {
      console.error('Error generating report:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    generateReport()
  }, [])

  if (loading || !report) {
    return (
      <Box sx={{ py: 4, display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
        <CircularProgress />
      </Box>
    )
  }

  return (
    <Box sx={{ py: 4 }}>
      <Typography variant="h4" sx={{ mb: 4, fontWeight: 'bold' }}>
        🤖 AI Analytics Coach
      </Typography>

      {/* Performance Scores */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {Object.entries(report.scores).map(([key, value]: [string, any]) => (
          <Grid item xs={12} sm={6} md={4} key={key}>
            <Card>
              <CardContent>
                <Typography color="textSecondary" gutterBottom>
                  {key.replace(/([A-Z])/g, ' $1').toUpperCase()}
                </Typography>
                <Typography variant="h5" sx={{ mb: 2 }}>{value}</Typography>
                <LinearProgress variant="determinate" value={value} />
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Key Insights */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h6" sx={{ mb: 2 }}>📋 Key Insights</Typography>
          <List>
            {report.insights.map((insight: string, index: number) => (
              <ListItem key={index}>
                <ListItemText primary={insight} />
              </ListItem>
            ))}
          </List>
        </CardContent>
      </Card>

      {/* Recommendations */}
      <Card>
        <CardContent>
          <Typography variant="h6" sx={{ mb: 2 }}>💡 Next Steps</Typography>
          {report.recommendations.map((rec: string, index: number) => (
            <Chip
              key={index}
              label={rec}
              sx={{ mr: 1, mb: 1 }}
              color="primary"
              variant="outlined"
            />
          ))}
          <Box sx={{ mt: 3 }}>
            <Button variant="contained" color="primary" onClick={generateReport}>
              Refresh Report
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Box>
  )
}

export default AICoach
