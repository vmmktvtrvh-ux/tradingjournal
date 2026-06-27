# PWA Setup Guide for Trading Journal

## ✨ What is a PWA?

A Progressive Web App (PWA) is a web application that works like a native app:
- Installable on home screen (iOS, Android, Windows, Mac)
- Works offline
- Sends push notifications
- Full screen experience
- Can sync data in background

## 📱 Installation Steps

### On Android:
1. Open the app in Chrome
2. Tap the three dots menu (⋮)
3. Select "Install app"
4. Confirm by tapping "Install"
5. App appears on your home screen

### On iPhone:
1. Open the app in Safari
2. Tap the Share button at the bottom
3. Select "Add to Home Screen"
4. Name it "Trading Journal"
5. Tap "Add"
6. App appears on your home screen

### On Windows 11:
1. Open the app in Edge or Chrome
2. Click the install icon in the address bar
3. Confirm installation
4. App appears in Start Menu and on desktop

### On Mac:
1. Open the app in Chrome
2. Click the menu icon (⋮)
3. Select "Install Trading Journal"
4. App appears in Applications and Dock

## 🔧 Features Enabled

✅ **Offline Support**
- Works without internet
- Trades cached locally
- Syncs when back online

✅ **Push Notifications**
- Trade reminders
- Market alerts
- Performance updates

✅ **App Shell Architecture**
- Instant loading
- Minimal data usage
- Smooth animations

✅ **Background Sync**
- Submit trades offline
- Automatic sync when online
- No data loss

✅ **Auto Updates**
- New version detection
- Automatic cache updates
- User-friendly update prompts

## 📦 What Gets Installed

```
TradingJournal App
├── Full App Code
├── All Charts & Components
├── Offline Data Store
├── 512x512 App Icon
├── Custom Splash Screen
└── ~3-5 MB total
```

## 🚀 First Time Setup (For Developers)

### 1. Install Dependencies
```bash
cd client
npm install
npm install workbox-window vite-plugin-pwa -D
```

### 2. Update Configuration
```bash
# Update vite config
cp vite.config-pwa.ts vite.config.ts

# Update package.json
cp package-pwa.json package.json
```

### 3. Update App.tsx
```bash
# Add PWA components
cp App-PWA.tsx App.tsx
cp main-new.tsx main.tsx
```

### 4. Generate Icons
Place these in `client/public/icons/`:
- icon-16x16.png
- icon-32x32.png
- icon-72x72.png
- icon-96x96.png
- icon-128x128.png
- icon-144x144.png
- icon-152x152.png
- icon-192x192.png
- icon-384x384.png
- icon-512x512.png
- icon-maskable-192x192.png (transparent background)
- icon-maskable-512x512.png (transparent background)

### 5. Build and Test
```bash
npm run build
npm run preview
```

Then open `http://localhost:4173` and test installation

## 🛠️ Files Added

- `manifest.json` - PWA manifest
- `browserconfig.xml` - Windows tiles config
- `sw.js` - Service Worker
- `components/PWAInstaller.tsx` - Installation prompt
- `components/UpdatePrompt.tsx` - Update notification
- `serviceWorkerRegister.ts` - SW registration
- `client/public/icons/*` - App icons
- `client/public/index.html` - PWA meta tags

## 🔄 Service Worker Strategies

**API Calls**: Network First
- Try to fetch fresh data
- Fall back to cached data if offline

**Static Assets**: Cache First
- Use cached version immediately
- Check for updates in background

**HTML Pages**: Network First
- Always try fresh version
- Use cached if offline

## 📊 Caches Used

- `trading-journal-v1` - App shell & static assets
- `trading-journal-api-v1` - API responses
- `trading-journal-runtime` - Dynamic HTML pages

## 🐛 Troubleshooting

### App Not Installing?
- Ensure HTTPS (or localhost)
- Check manifest.json is served correctly
- Verify service worker registered in DevTools

### Updates Not Working?
- Hard refresh (Cmd+Shift+R or Ctrl+Shift+R)
- Clear site data in Settings
- Uninstall and reinstall app

### Offline Not Working?
- Check service worker status in DevTools
- Verify "offline" mode in DevTools Network tab
- Check console for errors

## 📚 Resources

- [MDN PWA Guide](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps)
- [Web.dev PWAs](https://web.dev/progressive-web-apps/)
- [Workbox Documentation](https://developers.google.com/web/tools/workbox)

## 🎯 Next Steps

1. ✅ Set up PWA configuration
2. 🎨 Generate app icons (tools: ImageMagick, Figma)
3. 📱 Test on different devices
4. 🚀 Deploy to production
5. 📊 Monitor app metrics

## 📈 Performance Metrics to Track

- Time to Interactive (TTI)
- First Contentful Paint (FCP)
- Lighthouse PWA Score (target: 90+)
- Cache Hit Rate
- Offline Usage %

---

**Questions?** Check the PWA components in `client/src/components/`
