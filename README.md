# Countdown

A modern, mobile-first countdown timer app you can install as a Progressive
Web App on iOS and Android. Create countdowns for the events that matter,
each with its own custom background (solid color, gradient, built-in
wallpaper, or your own photo), and track them with a live, second-by-second
timer.

## Features

- **Installable PWA** — web app manifest, service worker with offline
  caching, standalone display mode, safe-area support for the iPhone
  notch/Dynamic Island.
- **Multiple countdowns** with title, date, time, notes, emoji, and category
  (Birthday, Travel, Bills, Event, Goal, Custom).
- **Live countdown** (days/hours/minutes/seconds), auto-updating every
  second, gracefully switching to a "completed" state once the date passes.
- **Custom backgrounds per countdown** — solid colors, gradients, 16
  built-in vector wallpapers across 8 themes (nature, mountains, beach,
  cities, space, abstract, holidays, minimal), or a photo uploaded from your
  device (compressed and stored locally in IndexedDB). Adjustable brightness
  and blur overlay for legibility, with a live preview before saving.
- **Home screen** with search, category filters, the next upcoming
  countdown highlighted, pin/favorite support, and a completed section.
- **Detail screen** with a full-screen background, glassmorphism timer
  card, parallax/fade on scroll, and a confetti celebration when a
  countdown hits zero.
- **Settings** — theme (system/light/dark), background animation and
  reduce-motion toggles, local notification reminders, "use one background
  for everything" mode, and JSON import/export for backing up your data.
- **100% local storage** — countdowns in `localStorage`, photos in
  IndexedDB. No backend, no account, no network required after first load.

## Tech stack

- React 19 + TypeScript
- Vite 8 (`vite-plugin-pwa` for the manifest/service worker, `@tailwindcss/vite` for styling)
- Tailwind CSS v4
- `react-router-dom` (hash-based routing, so the built app works from any
  static host without server rewrites)
- `idb` for IndexedDB photo storage, `canvas-confetti` for celebrations

## Project structure

```
src/
  components/       Reusable UI: CountdownCard, BackgroundPicker, BackgroundView,
                     EmojiPicker, Layout, Navigation, PageHeader, EmptyState, ...
  context/           CountdownsContext, SettingsContext, NowContext (shared 1s clock)
  hooks/             useBackgroundLayers, useCountdownNotifications
  lib/               storage.ts, photoStore.ts, wallpapers.ts, colorPresets.ts,
                     time.ts, dateInput.ts, confettiSeen.ts
  screens/           HomeScreen, CountdownFormScreen, CountdownDetailScreen, SettingsScreen
  types/             countdown.ts, settings.ts
public/
  icons/             generated app icons (see scripts/generate-icons.mjs)
  wallpapers/        generated built-in wallpaper backgrounds (see scripts/generate-wallpapers.mjs)
scripts/
  generate-icons.mjs        regenerates public/icons/* from scripts/icon-source*.svg via sharp
  generate-wallpapers.mjs   regenerates public/wallpapers/*.svg
```

## Running locally

Requires Node 20+.

```bash
npm install
npm run dev
```

Open the printed local URL (typically `http://localhost:5173`) on your
computer, or on your phone via the "Network" URL Vite prints, to test the
mobile layout on a real device.

## Building for production

```bash
npm run build
npm run preview   # serve the production build locally on http://localhost:4173
```

`npm run build` type-checks with `tsc` and then produces `dist/`, including
the web app manifest and a generated service worker (via `vite-plugin-pwa` /
Workbox) that precaches the app shell, icons, and built-in wallpapers.

## Testing

- `npm run lint` — runs Oxlint.
- There is no automated test suite; verify changes by running `npm run dev`
  (or `npm run build && npm run preview`) and exercising the app in a
  browser or on a device — create/edit/delete a countdown, try each
  background type, and check both light and dark mode.

## Installing as a PWA

1. Build and serve the app over HTTPS (required for service workers outside
   `localhost`) — e.g. deploy `dist/` to any static host (Netlify, Vercel,
   GitHub Pages, Cloudflare Pages, etc.). No server-side rendering or
   rewrites are needed since routing is hash-based.
2. **iOS (Safari):** open the site, tap the Share icon, then "Add to Home
   Screen".
3. **Android (Chrome):** open the site, tap the "Install app" prompt or the
   ⋮ menu → "Install app".
4. Launch it from the home screen — it opens in standalone mode with no
   browser chrome, respecting the device's safe areas.

## Regenerating icons or wallpapers

```bash
node scripts/generate-icons.mjs       # requires the `sharp` dev dependency
node scripts/generate-wallpapers.mjs
```

Edit `scripts/icon-source.svg` / `scripts/icon-source-maskable.svg` to
change the app icon, or `scripts/generate-wallpapers.mjs` to add or tweak
built-in wallpapers, then re-run the corresponding script.

## Notes & limitations

- Local notification reminders fire only while the app is open (foreground
  or backgrounded tab); there is no push server, so reminders won't wake a
  fully closed app.
- JSON export/import carries countdown data and background *references*;
  uploaded photos live in this device's IndexedDB and are not bundled into
  the exported file, so photo backgrounds won't follow an import to a new
  device.
