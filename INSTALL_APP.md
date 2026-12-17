# KundaliPad – Install guide

## Windows (.exe)
1. Pehle website ko Vercel par deploy rakho (URL `desktop/config.json` me `appUrl` me daalo).
2. GitHub par project push karo → Actions → "Build Windows app" → Run workflow.
3. Artifacts se `KundaliPad-Windows` download karo → `KundaliPad Setup 1.0.0.exe` (installer) aur portable `.exe`.
   Ya apne Windows PC par: `cd desktop && npm install && npm run dist` → `desktop/dist/`.

Windows PC par bina .exe ke bhi: Edge/Chrome me site kholo → Install app.

## iPhone / iPad (bina App Store)
1. Safari me site kholo (Chrome nahi, Safari hi).
2. Share button → "Add to Home Screen" → Add.
3. Home screen par KundaliPad icon se full-screen app ki tarah khulega.
