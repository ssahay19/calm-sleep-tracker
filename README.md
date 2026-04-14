# Calm Sleep

A cross-platform sleep tracking app for logging overnight sleep and daytime sleepiness. Built with Ionic, Angular, and Capacitor, the app lets users record sleep patterns, rate daytime sleepiness using the Stanford Sleepiness Scale, and view recent history with local on-device persistence.

## Features

- **Log overnight sleep** — Enter when you went to bed and when you woke up; duration is computed automatically.
- **Log sleepiness** — Quick 1–7 scale with descriptions; optional timestamp for experience sampling–style entries throughout the day.
- **View history** — Browse overnight sleep and sleepiness entries separately, sorted by most recent.
- **Local persistence** — Data is saved with the Capacitor Preferences API (UserDefaults on iOS, SharedPreferences on Android, `localStorage` in the browser) so logs survive app restarts.

## Design

The UI uses a calm twilight landscape background, segmented navigation, and toast feedback after logging entries.

## Requirements

- Node.js (LTS recommended)
- npm

## Getting started

```bash
cd sleeptracker
npm install
npm start
```

Open the URL shown in the terminal (by default **http://localhost:4200/**). For the classic Ionic port:

```bash
npm start -- --port 8100
```

Use your browser’s device toolbar (responsive mode) to preview a mobile layout.

### Production build

```bash
cd sleeptracker
npm run build
```

Output is written to `sleeptracker/www`.

### Native iOS / Android (optional)

From `sleeptracker`:

```bash
npx cap add ios
npx cap add android
npx cap sync
```

Open the native project in Xcode or Android Studio as usual for Capacitor.

## Privacy

All sleep data stays on the device (or in the browser’s local storage). Nothing is sent to a server by this app.

## Tech stack

- Angular 19 · Ionic 8 · Capacitor 7  
- TypeScript · SCSS

## License

This project is provided as-is for learning and demonstration. Third-party assets (e.g. framework licenses) apply to their respective packages.
