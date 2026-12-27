This repository is portfolio site of Eugene Savin: Astro, static, EN/RU. 

Commands are in `package.json`.

Node version is in `.nvmrc`.

```bash
nvm use
npm ci
npm run dev
```

Checks: `npm test`. Build: `npm run build`. Preview: `npm run preview`.

Keep `public/ads.txt`, `public/app-ads.txt` and `googlefd374077928e1f42.html` unchanged.

## Project Map

- `src/pages/` — `/`, `/en/`, `/ru/`
- `src/components/` — page, cards, dialogs
- `src/data/` — profile and projects
- `src/assets/projects/` — icons and screenshots
- `src/styles/` — tokens and styles
- `scripts/check-dist.mjs` — `dist` checks
- `public/` — ads, favicon, Google verification
