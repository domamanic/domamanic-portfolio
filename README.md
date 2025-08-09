# Domamanic — Portfolio

A one-page React + Tailwind site. Filterable work grid, lightbox player, dark mode.

## Run locally
```bash
npm i
npm run dev
```

## Build
```bash
npm run build
npm run preview
```

## Deploy (Vercel — quickest)
1. Create a new GitHub repo and push this folder.
2. Go to https://vercel.com/new and import the repo.
3. Framework preset: **Vite**, build command: `npm run build`, output: `dist`.
4. Click **Deploy**. You’ll get a live URL in ~1 minute.

## Deploy (Netlify)
- New site from Git → pick the repo.
- Build command: `npm run build`.
- Publish directory: `dist`.

## Edit content
Open `src/App.tsx`:
- Update `SITE` (email/links/tagline).
- Edit `PROJECTS` (cover, videoUrl, tags, artist/title/year).
