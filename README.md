# Game Hub

**Game Hub** is a lightweight, bilingual (English / Ukrainian) static gaming portal built with React, TypeScript, Vite, and plain CSS, served in production by Nginx inside a minimal Alpine Docker container.

## Features

- **Modern Dark Theme**: Clean obsidian palette with warm amber focal accents and subtle CSS transitions.
- **Bilingual Interface (`EN / УКР`)**: Full English and Ukrainian translations with preference persisted in `localStorage`.
- **Configurable Game Catalog**: Add, reorder, feature, or mark games as online, offline, or coming soon by editing `src/data/games.json` — no React component edits needed.
- **Accessible Stretched Game Cards**: Entire card surface is clickable while preserving a clearly identifiable title link.
- **Zero Backend Footprint**: Pure static HTML/CSS/JS bundle served via Nginx (`~64 MB` memory limit in Docker).

## Project Structure

```text
├── src/
│   ├── assets/images/        # Game & hero artwork
│   ├── components/           # Header, Hero, GamesLibrary, GameCard, ComingSoon, PortalOverview, Footer
│   ├── config/catalog.ts     # Catalog loader & sorting logic
│   ├── data/games.json       # Configurable game catalog
│   ├── hooks/useLanguage.ts  # Language state & localStorage persistence
│   ├── i18n/translations.ts  # EN / UK interface translations
│   ├── types/game.ts         # TypeScript interfaces
│   ├── App.tsx
│   ├── index.css             # Plain CSS design system & responsive rules
│   └── main.tsx
├── Dockerfile                # Multi-stage Node build -> Nginx Alpine runtime
├── docker-compose.yml
├── nginx.conf
└── package.json
```

## How to Add a New Game

You can add a new game without modifying any React components:

1. **Add artwork**: Place your game image (4:3 aspect ratio recommended) inside `src/assets/images/` (or `public/images/`).
   - Note: `vite.config.ts` copies `src/assets/` into `dist/src/assets/`, so `/src/assets/images/your-image.jpg` works in both dev and production Nginx builds.
2. **Add an entry to `src/data/games.json`**:

```json
{
  "id": "preference",
  "order": 5,
  "featured": false,
  "category": "cards",
  "status": "online",
  "comingSoon": false,
  "url": "https://preference.example.com",
  "artwork": "/src/assets/images/game_preference.jpg",
  "title": {
    "en": "Preference",
    "uk": "Преферанс"
  },
  "description": {
    "en": "Classic three-player trick-taking card game.",
    "uk": "Класична карткова гра на взятки для трьох гравців."
  }
}
```

### Supported Fields in `src/data/games.json`

| Field | Type | Description |
| --- | --- | --- |
| `id` | `string` | Unique identifier |
| `order` | `number` | Display sort order (ascending) |
| `featured` | `boolean` | Highlights game in the Featured filter & metadata |
| `category` | `"cards" \| "board" \| "strategy" \| "arcade"` | Game category (automatically creates filter tabs when active) |
| `status` | `"online" \| "offline" \| "coming_soon"` | Availability status shown on the card |
| `comingSoon` | `boolean` | Places the game in the Coming Soon section when `true` |
| `url` | `string` | Target game website URL (opens in a new tab) |
| `artwork` | `string` | Path to card artwork |
| `title` | `{ en: string, uk: string }` | Localized game title |
| `description` | `{ en: string, uk: string }` | Localized short description |

## How to Update Translations

All UI strings, navigation labels, category names, and status labels live in `src/i18n/translations.ts` under the `en` and `uk` keys.

- To update existing UI copy, edit the corresponding string in `translations.en` or `translations.uk`.
- To add a new category, add its key to `GameCategory` in `src/types/game.ts` and add its localized label under `categories` in both `en` and `uk` inside `src/i18n/translations.ts`.

## How to Customize Easter Eggs & Jokes

All Easter eggs, secret words, and jokes live in a single bilingual file: `src/data/easterEggs.json`. You can replace any line with your own jokes without touching React components:

- `footerQuips`: Rotating jokes in the footer (click the footer text to cycle through them).
- `brandMultiClick`: Triggered after clicking the **Game Hub** logo `clicksRequired` times (default `5`).
- `heroDoubleClick`: Triggered when double-clicking the hero table image.
- `comingSoonClicks`: Funny replies when clicking an unreleased card in **Coming Soon** (`byGameId` matches `id` from `games.json`, `fallback` applies to any new game).
- `secretWords`: Typing any listed word on the keyboard anywhere on the page (supports both Latin and Ukrainian layouts, e.g. `durak`, `дурак`, `fish`, `риба`, `gg`, `гг`) triggers a toast and optional `effect` (`"none"`, `"gold-flash"`, or `"card-tilt"`).
- `konamiCode`: Entering `↑ ↑ ↓ ↓ ← → ← → B A` reveals a random fortune from `fortunes`.
- `consoleGreeting`: Message printed in the browser DevTools console.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production Build & Docker Deployment

### Static Vite Build

```bash
npm run build
```

The production static files are output to `dist/`.

### Deploy with Docker Compose (Nginx)

```bash
docker compose up -d --build
```

The portal will be available at `http://localhost:8080` (override with `PORT=80 docker compose up -d --build`).

### Deploy with Docker CLI

```bash
docker build -t game-hub:latest .
docker run -d --name game-hub -p 8080:80 --restart unless-stopped game-hub:latest
```
