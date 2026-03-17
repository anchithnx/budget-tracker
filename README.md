# 💸 Budget Tracker — PWA

A personal budget tracker that works as an installable app on Android and iPhone. Tracks daily expenses, major one-time costs, GPay vs cash split, monthly budget, and quarterly summaries.

---

## 🚀 Setup: GitHub → Live App → Phone (10 minutes)

### Step 1 — Create GitHub repository

1. Go to [github.com](https://github.com) and sign in (or sign up free)
2. Click the **+** button → **New repository**
3. Name it: `budget-tracker`
4. Set it to **Public**
5. Click **Create repository**

---

### Step 2 — Upload the files

In your new empty repository:

1. Click **uploading an existing file** (or drag & drop)
2. Upload ALL files from this zip:
   - `index.html`
   - `manifest.json`
   - `sw.js`
   - `icons/` folder (all 8 icon files)
   - `.github/workflows/deploy.yml`
3. Click **Commit changes**

---

### Step 3 — Enable GitHub Pages

1. Go to your repo → **Settings** tab
2. Scroll down to **Pages** (left sidebar)
3. Under **Source**, select **GitHub Actions**
4. Wait ~60 seconds — GitHub will build and deploy automatically
5. Your app URL will appear:
   ```
   https://YOUR-USERNAME.github.io/budget-tracker/
   ```

---

### Step 4 — Install on your phone

#### Android (Chrome) — Easiest
1. Open the URL in Chrome
2. A purple **"Install Budget Tracker"** banner appears at the bottom
3. Tap **Install** → Done! App appears on your home screen

#### iPhone (Safari) — Manual
1. Open the URL in **Safari** (must be Safari, not Chrome)
2. Tap the **Share button** (box with arrow at bottom)
3. Scroll down → tap **"Add to Home Screen"**
4. Tap **Add** → Done!

---

## ✨ Features

- 📅 **Monthly view** — budget bar, daily vs major split, GPay/cash breakdown
- 📋 **Daily log** — grouped by date, searchable, filterable
- 🎯 **Major expenses** — separate track record with all-time history
- 📊 **Quarterly view** — 3-month summary with per-month breakdowns
- 💡 **AI insights** — personalized tips based on your actual spending
- 💾 **Data persists** — saved locally on your phone, works offline
- 📲 **Install as app** — full screen, no browser bar, home screen icon

---

## 🔄 Updating the app later

To update the app after changes:
1. Edit files in GitHub (click file → pencil icon)
2. Commit the change
3. GitHub automatically redeploys in ~60 seconds
4. Refresh the app on your phone once to get the update

---

## 📁 File structure

```
budget-tracker/
├── index.html              ← Main app (all-in-one)
├── manifest.json           ← PWA config (name, icons, colors)
├── sw.js                   ← Service worker (offline support)
├── icons/
│   ├── icon-72.png
│   ├── icon-96.png
│   ├── icon-128.png
│   ├── icon-144.png
│   ├── icon-152.png
│   ├── icon-192.png
│   ├── icon-384.png
│   └── icon-512.png
└── .github/
    └── workflows/
        └── deploy.yml      ← Auto-deploy to GitHub Pages
```
