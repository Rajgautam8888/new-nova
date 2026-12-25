# NOVA OS starter

## Files
- `index.html`: HTML + all CSS in one file
- `app.js`: app interactions
- `manifest.json`: installable PWA metadata
- `sw.js`: basic offline cache

## Run locally
1. Open this folder in VS Code.
2. Start VS Code Live Server on `index.html` (or run any local HTTP server).
3. Open the shown `http://127.0.0.1:...` URL.
4. On Android Chrome, open the deployed HTTPS URL and use browser menu -> Add to Home screen / Install app.

## Important limits
This is a web app that imitates a phone interface, not a replacement operating system. A browser cannot provide real Android system settings, change Wi-Fi/Bluetooth radios, install Play Store apps, replace the system lock screen, or hide all system UI. Camera requires HTTPS or localhost and permission. The demo PIN is not secure authentication.
