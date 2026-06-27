import React, { useEffect, useState } from 'react'
import {
  Snackbar,
  Alert,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Box,
  Typography,
} from '@mui/material'
import { Download as DownloadIcon } from '@mui/icons-material'

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

const PWAInstaller: React.FC = () => {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null)
  const [showPrompt, setShowPrompt] = useState(false)
  const [showDialog, setShowDialog] = useState(false)
  const [isInstalled, setIsInstalled] = useState(false)

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault()
      setDeferredPrompt(e as BeforeInstallPromptEvent)
      setShowPrompt(true)
    }

    window.addEventListener('beforeinstallprompt', handler)

    // Check if app is already installed
    if (window.matchMedia('(display-mode: standalone)').matches) {
      setIsInstalled(true)
    }

    window.addEventListener('appinstalled', () => {
      setIsInstalled(true)
      setShowPrompt(false)
    })

    return () => {
      window.removeEventListener('beforeinstallprompt', handler)
    }
  }, [])

  const handleInstall = async () => {
    if (!deferredPrompt) return

    deferredPrompt.prompt()
    const { outcome } = await deferredPrompt.userChoice

    if (outcome === 'accepted') {
      setShowPrompt(false)
      setShowDialog(true)
    }
    setDeferredPrompt(null)
  }

  if (!showPrompt || isInstalled) return null

  return (
    <>
      {/* Installation Prompt Snackbar */}
      <Snackbar
        open={showPrompt && !showDialog}
        autoHideDuration={10000}
        onClose={() => setShowPrompt(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          onClose={() => setShowPrompt(false)}
          severity="info"
          sx={{ width: '100%', display: 'flex', alignItems: 'center', gap: 2 }}
          action={
            <Button
              color="inherit"
              size="small"
              onClick={handleInstall}
              startIcon={<DownloadIcon />}
            >
              Install
            </Button>
          }
        >
          Install Trading Journal as an app on your device!
        </Alert>
      </Snackbar>

      {/* Success Dialog */}
      <Dialog open={showDialog} onClose={() => setShowDialog(false)}>
        <DialogTitle>✅ Installation Complete!</DialogTitle>
        <DialogContent>
          <Box sx={{ py: 2 }}>
            <Typography gutterBottom>
              Trading Journal has been installed on your device!
            </Typography>
            <Typography variant="body2" color="textSecondary" sx={{ mt: 2 }}>
              You can now:
            </Typography>
            <Typography variant="body2" component="ul" sx={{ mt: 1 }}>
              <li>Access the app from your home screen</li>
              <li>Use it offline</li>
              <li>Get push notifications</li>
              <li>Get faster load times</li>
            </Typography>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowDialog(false)} variant="contained">
            Got it!
          </Button>
        </DialogActions>
      </Dialog>
    </>
  )
}

export default PWAInstaller
