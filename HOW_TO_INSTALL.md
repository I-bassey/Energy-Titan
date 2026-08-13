# Energy Titan — How to Get This on Your Android Phone

## OPTION A: Play Instantly (No Install Needed)
The fastest way. Takes 2 minutes.

1. **Host the game free on GitHub Pages:**
   - Go to github.com → New Repository → name it `energy-titan` → Public
   - Upload all files from the ZIP (drag & drop the unzipped folder)
   - Go to Settings → Pages → Source: `main` branch → `/root`
   - Your game URL: `https://YOUR-USERNAME.github.io/energy-titan/`

2. **Add to Home Screen on Android:**
   - Open Chrome on your phone
   - Go to your GitHub Pages URL
   - Tap the 3-dot menu → "Add to Home screen"
   - Name it "Energy Titan" → Add
   - **It now runs exactly like an APK** — fullscreen, offline, no browser bar

---

## OPTION B: Convert to Real APK (Free, ~20 min)

### Method 1: PWABuilder (Easiest — No Coding)
1. Host on GitHub Pages (Step A above)
2. Go to **pwabuilder.com** on your PC
3. Enter your GitHub Pages URL → Start
4. Click "Android" → Download Package
5. It generates a real `.apk` file
6. Transfer to your phone → Install (enable "Unknown Sources" in Settings first)

### Method 2: WebIntoApp (Alternative)
1. Go to **webintoapp.com**
2. Enter your hosted URL
3. Configure: App Name = "Energy Titan", Package = `com.energytitan.game`
4. Download APK → install on phone

### Method 3: Capacitor (For Developers)
If you have Android Studio and Node.js:

```bash
# Install Capacitor
npm install -g @capacitor/cli @capacitor/core @capacitor/android

# Init in the energytitan folder
cd energytitan
npm init -y
npx cap init "Energy Titan" "com.energytitan.game" --web-dir .

# Add Android
npx cap add android

# Build APK in Android Studio
npx cap open android
# In Android Studio: Build → Build Bundle(s)/APK(s) → Build APK(s)
```

---

## OPTION C: Play Directly From Phone Storage (Simplest Local Test)

1. Unzip the ZIP file
2. Copy the entire `energytitan` folder to your phone's Downloads
3. Open Chrome on your phone
4. Type in the address bar: `file:///sdcard/Download/energytitan/index.html`
5. Game loads immediately — no internet needed
   *(Note: Service worker won't work locally, but all game features do)*

---

## File Structure (for reference)
```
energytitan/
├── index.html          ← Main entry point
├── manifest.json       ← PWA config
├── sw.js               ← Offline service worker
├── css/
│   └── style.css       ← All styling
├── js/
│   ├── gamedata.js     ← All story, scenes, characters, endings
│   ├── engine.js       ← Save/load, stats, game logic
│   └── ui.js           ← All screen renderers
└── assets/
    ├── icon-192.png    ← App icon (small)
    └── icon-512.png    ← App icon (large)
```

---

## Game Features Included
- ✅ 8 Phases spanning 47 years
- ✅ 35+ story scenes with full narrative
- ✅ 15+ decision points with branching consequences  
- ✅ 12-stat RPG system (Technical, Leadership, Ethics, etc.)
- ✅ 4 character archetypes at game start
- ✅ Mission system with stat-gated outcomes
- ✅ Crisis management multi-task scenes
- ✅ Empire builder capital allocation (Phase 7)
- ✅ 12 different endings based on all your decisions
- ✅ 10 unlockable achievements
- ✅ Career timeline map
- ✅ Full persistent save (localStorage)
- ✅ Works completely offline
- ✅ Fullscreen mobile UI, touch-optimized
- ✅ Android back button support
