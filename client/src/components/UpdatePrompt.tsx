import React, { useEffect, useState } from 'react'
import {
  Snackbar,
  Alert,
  Button,
  Box,
} from '@mui/material'
import { Refresh as RefreshIcon } from '@mui/icons-material'
import { wb } from '../serviceWorkerRegister'

const UpdatePrompt: React.FC = () => {
  const [showUpdate, setShowUpdate] = useState(false)

  useEffect(() => {
    if (wb) {
      wb.addEventListener('waiting', () => {
        setShowUpdate(true)
      })
    }
  }, [])

  const handleUpdate = () => {
    if (wb && wb.controller) {
      wb.addEventListener('controlling', () => {
        window.location.reload()
      })
      wb.messageSkipWaiting()
    }
  }

  return (
    <Snackbar
      open={showUpdate}
      anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
    >
      <Alert
        severity="info"
        sx={{ width: '100%', display: 'flex', alignItems: 'center', gap: 2 }}
        action={
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Button
              color="inherit"
              size="small"
              onClick={handleUpdate}
              startIcon={<RefreshIcon />}
            >
              Update
            </Button>
            <Button
              color="inherit"
              size="small"
              onClick={() => setShowUpdate(false)}
            >
              Later
            </Button>
          </Box>
        }
      >
        🚀 A new version of Trading Journal is available!
      </Alert>
    </Snackbar>
  )
}

export default UpdatePrompt
