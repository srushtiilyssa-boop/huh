# huh? — Say it. Get it. Anywhere.

A modern, funky, and fully responsive multilingual translation app built with React + Vite + Tailwind CSS, with native Android mobile support powered by **Capacitor**.

## Features

- 🌍 Multilingual translation: English, Hindi, Kannada, Tamil, Telugu, and Spanish
- ✦ Smart source language auto-detection
- 💾 Local translation history with time-based grouping (Today, Yesterday, This Week, Older)
- 🔍 Live search across history and previous translations
- ❤️ Favourites system for quick access to saved phrases
- 📱 Native Mobile App ready via Capacitor (Android & iOS)
- 🎨 Funky startup branding (#FAF8F2 Warm Cream, #7357E8 Electric Purple, #D9F36A Lime Accent)

---

## Mobile App (Android)

Your React web app has been converted into a native Android app using **Capacitor**.

### Prerequisites for Mobile Build
- **Android Studio** ([Download Android Studio](https://developer.android.com/studio))
- Android SDK & Java JDK (bundled with Android Studio)

### Mobile Workflow Commands

1. **Build & Sync Web Code into Android:**
   ```bash
   npm run cap:build
   ```
   *(This builds your latest React code and copies it directly into the native Android folder)*

2. **Open in Android Studio:**
   ```bash
   npm run cap:open
   ```
   *(Opens the `android` folder in Android Studio where you can click "Run" on an emulator or plugged-in Android device, or generate an APK)*

3. **Run directly to a connected Android phone or emulator:**
   ```bash
   npm run cap:run
   ```

---

## Web Development

### Install Dependencies
```bash
npm install
```

### Start Local Web Dev Server
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build Web Production Bundle
```bash
npm run build
```

---

## Project Structure

```
huh/
├── android/               # Native Android project (Capacitor)
├── capacitor.config.json  # Capacitor mobile configuration
├── public/                # Static assets & favicon
├── src/
│   ├── components/        # UI components (Navbar, BottomNav, LanguagePicker, Cards, Toast)
│   ├── context/           # Global state (history, favourites)
│   ├── pages/             # Pages (Translator, History, Favourites, About)
│   ├── utils/             # API helpers & constants
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css          # Styling & custom animations
├── package.json
└── vite.config.js
```
