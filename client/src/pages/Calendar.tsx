import React from 'react'
import { Box, Typography, Card, CardContent, Grid } from '@mui/material'

const Calendar: React.FC = () => {
  return (
    <Box sx={{ py: 4 }}>
      <Typography variant="h4" sx={{ mb: 4, fontWeight: 'bold' }}>
        📅 Trading Calendar
      </Typography>

      <Card>
        <CardContent>
          <Typography variant="h6" sx={{ mb: 2 }}>Daily Performance Calendar</Typography>
          <Grid container spacing={1}>
            {Array.from({ length: 30 }).map((_, i) => (
              <Grid item xs={12 / 7} key={i}>
                <Card sx={{ p: 1, textAlign: 'center', cursor: 'pointer', '&:hover': { backgroundColor: '#2c2c2c' } }}>
                  <Typography variant="caption">Day {i + 1}</Typography>
                  <Typography variant="body2" sx={{ color: Math.random() > 0.5 ? '#4caf50' : '#f44336' }}>
                    ${(Math.random() * 500).toFixed(0)}
                  </Typography>
                </Card>
              </Grid>
            ))}
          </Grid>
        </CardContent>
      </Card>
    </Box>
  )
}

export default Calendar
