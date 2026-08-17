# CineScope

A polished, Netflix-inspired streaming discovery frontend for browsing films and series. The interface has an original CineScope visual identity and uses [TMDB](https://www.themoviedb.org/) for live catalogue, search, detail, and trailer data. It is not affiliated with, endorsed by, or a recreation of the Netflix service.

Built and adapted for a portfolio by [Jisnu Vardhan](https://github.com/jisnuvardhan).

## Features

- Browse trending, popular, top-rated, movie, and TV collections
- Dedicated movie and series catalogue pages with genre-based rows
- Debounced TMDB title search with loading, empty, and error states
- Detailed movie and series views with runtime, rating, genres, overview, and an available YouTube trailer
- Persistent browser-based watchlist; no account or backend is required
- Responsive navigation and layouts for desktop, tablet, and mobile
- Keyboard-accessible navigation, controls, and focus states
- Clear configuration and API-failure feedback when a TMDB key is missing or invalid

## Technology stack

- React 18 and TypeScript
- Redux Toolkit and React Redux
- React Router
- Axios
- TMDB API
- Webpack 5 and CSS

## Screenshots

Add your own local screenshots here after running the application with a TMDB key. The original project screenshot and demo GIF were intentionally removed because they represented the previous project branding.
<img width="1920" height="1200" alt="CineScope - Movies" src="https://github.com/user-attachments/assets/0121c32f-a6fa-4ef7-a75a-1d3c2483badc" />
<img width="1920" height="1200" alt="CineScope - Home Page" src="https://github.com/user-attachments/assets/ad01f5db-4958-41cc-b28b-265458ab633d" />
<img width="1920" height="1200" alt="CineScope - 2" src="https://github.com/user-attachments/assets/80c7ad3d-2aed-4d87-ad65-270c340dae63" />
<img width="1920" height="1200" alt="CineScope - 1" src="https://github.com/user-attachments/assets/83bdecb8-77ed-475b-879b-3982350727ce" />


## Installation

1. Clone or download this repository.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Copy `.env.example` to a new `.env` file in the project root.
4. Add a TMDB v3 API key to the new file:

   ```env
   API_KEY=your_tmdb_api_key_here
   ```

5. Start the development server:

   ```bash
   npm run start:dev
   ```

The development server reports its local address in the terminal.

## TMDB API setup

Create a TMDB account and request a v3 API key from the [TMDB API settings](https://www.themoviedb.org/settings/api). This client-side project sends the key with browser requests to TMDB; it is therefore not a server-side secret. Keep your real `.env` file private and never commit it.

`.env`, `.env.local`, and `.env.*.local` are ignored by Git. Only the safe `.env.example` template is tracked.

## Commands

| Command | Purpose |
| --- | --- |
| `npm install` | Install the locked project dependencies. |
| `npm run start:dev` | Start the local Webpack development server. |
| `npm run build` | Create an optimized production build in `dist/`. |
| `npm run build:dev` | Create a development build in `dist/`. |

## Project structure

```text
src/
├── components/     # Shared layout, cards, content rows, and feedback UI
├── hooks/          # Reusable React hooks
├── pages/          # Discovery, catalogues, search, watchlist, and details routes
├── services/       # TMDB API client and catalogue definitions
├── store/          # Redux Toolkit catalogue and persistent watchlist state
├── types/          # TMDB data contracts and UI helpers
├── styles.css      # Responsive visual system
└── index.tsx       # Application entry point
```

## Main functionality

The app loads curated catalogue rows from TMDB and turns every result into a detail route. A title can be saved to or removed from **My list**, which is stored with `localStorage` in the current browser. Search requests are debounced to avoid needless API calls. Each network-driven view explains loading, missing configuration, empty results, and request failures instead of silently failing.

## What I implemented and modified

- Rebuilt the incomplete cloned interface into an original CineScope design system and responsive application layout
- Replaced copied Netflix logo, fonts, terminology, static media, profile UI, demo GIF, and original deployment promotion
- Corrected the Webpack application entry point and production build command
- Reworked TMDB requests to use controlled environment-variable injection rather than exposing all build-time environment values
- Added proper TypeScript domain types, reusable content components, complete routes, trailer support, persistent watchlist, and error handling
- Removed unused Firebase, Storybook, legacy Redux, `react-player`, obsolete build tooling, and unused legacy source files

## Credits and attribution

This project is a substantial adaptation of an earlier open-source project by **Andres Alcocer**. The original source is MIT licensed; the required copyright and permission notice remain in [LICENSE](LICENSE).

Movie, series, image, and trailer metadata are provided by [TMDB](https://www.themoviedb.org/). This product uses the TMDB API but is not endorsed or certified by TMDB.

## License

Distributed under the [MIT License](LICENSE). The original copyright notice for Andres Alcocer is retained as required by that license.
