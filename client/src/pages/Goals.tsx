import React from 'react'
import { Box, Typography, Card, CardContent, LinearProgress, Grid } from '@mui/material'

const Goals: React.FC = () => {
  const goals = [
    { title: 'Pass TradeDay Evaluation', progress: 65, target: '2.5R average' },
    { title: 'Achieve 70% Win Rate', progress: 58, target: '70%' },
    { title: 'No Revenge Trading (30 days)', progress: 45, target: '30 days' },
    { title: 'Monthly Profit Target', progress: 72, target: '$5,000' },
  ]

  return (
    <Box sx={{ py: 4 }}>
      <Typography variant="h4" sx={{ mb: 4, fontWeight: 'bold' }}>
        🎯 Goals & Progress
      </Typography>

      <Grid container spacing={3}>
        {goals.map((goal, index) => (
          <Grid item xs={12} key={index}>
            <Card>
              <CardContent>
                <Typography variant="h6" sx={{ mb: 1 }}>{goal.title}</Typography>
                <Typography variant="body2" color="textSecondary" sx={{ mb: 2 }}>{goal.target}</Typography>
                <LinearProgress variant="determinate" value={goal.progress} sx={{ mb: 1 }} />
                <Typography variant="body2" align="right">{goal.progress}%</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  )
}

export default Goals
