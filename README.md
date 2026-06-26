# Garjanaa Mobile

React Native mobile app for [Garjanaa](../Garjanaa-web/) — India's social voice platform.

## Stack

- **Expo SDK 55** + **Expo Router** (compatible with App Store / Play Store Expo Go)
- **React Native Paper** (Material UI — matches web MUI)
- **NativeWind v4** (Tailwind — same design tokens as web)
- **Zustand** + **React Query**

## Getting started

```bash
cd Garjanaa-mobile
cp .env.example .env
npm install
npm start
```

Press `a` for Android emulator, `i` for iOS simulator, or scan the QR code with Expo Go.

### Connect to the web API

1. Start the web backend: `cd ../Garjanaa-web && npm run dev`
2. Set `EXPO_PUBLIC_API_URL` in `.env`:
   - iOS simulator / web: `http://localhost:3000`
   - Android emulator: `http://10.0.2.2:3000`
   - Physical device: your machine's LAN IP

## Project structure

```
app/
  index.tsx           Welcome screen
  (auth)/             Login & register
  (tabs)/             Main app tabs (matches web MobileNav)
  compose.tsx         Garjao! compose modal
components/
  ui/                 GarjanaButton, GarjanaAvatar, GarjanaLoader
  feed/               PostCard, FeedTabs
  auth/               AuthShell
theme/                Colors + React Native Paper theme
lib/                  API client, utils (shared with web)
types/                Shared TypeScript interfaces
store/                Zustand stores
```

## Screens

| Tab | Route | Web equivalent |
|-----|-------|----------------|
| Home | `/(tabs)/home` | `/home` |
| Communities | `/(tabs)/communities` | `/communities` |
| Explore | `/(tabs)/explore` | `/explore` |
| Alerts | `/(tabs)/notifications` | `/notifications` |
| Messages | `/(tabs)/messages` | `/messages` |
| Profile | `/(tabs)/profile` | `/profile/[username]` |

## Design tokens

Saffron `#FF9933`, Navy `#000080`, Green `#138808` — ported from `Garjanaa-web/tailwind.config.ts`.

## Demo mode

Login/register currently use demo auth (no API required). Wire real auth by connecting `lib/api.ts` to NextAuth mobile endpoints.
