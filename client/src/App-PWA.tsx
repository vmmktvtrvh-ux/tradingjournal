import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { ThemeProvider, createTheme } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import TradeEntry from './pages/TradeEntry'
import Analytics from './pages/Analytics'
import Calendar from './pages/Calendar'
import Goals from './pages/Goals'
import AICoach from './pages/AICoach'
import PWAInstaller from './components/PWAInstaller'
import UpdatePrompt from './components/UpdatePrompt'
import './App.css'

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
    background: {
      default: '#121212',
      paper: '#1e1e1e',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
  },
})

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/trade-entry" element={<TradeEntry />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/calendar" element={<Calendar />} />
            <Route path="/goals" element={<Goals />} />
            <Route path="/ai-coach" element={<AICoach />} />
          </Routes>
        </Layout>
      </Router>
      <PWAInstaller />
      <UpdatePrompt />
    </ThemeProvider>
  )
}

export default App
