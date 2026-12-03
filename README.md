# Pablo Mira — Personal site

Single-page personal profile built with Angular 21, standalone components, Signals, Tailwind CSS and a responsive Bento layout. The default language and theme are Spanish and dark; both can be changed without reloading the page.

Sections (hash routes):
- `/#/` — Home: profile, stack, reading, anime list, lifestyle, media gallery.
- `/#/gym` — Gym section with training media.
- `/#/walks` — Walking section with landscapes, buildings and flowers.
- `/#/cats` — Cat corner with a "pet the cat" purr counter (persisted in `localStorage`) and cat media.

## Run locally

```bash
npm ci
npm start
```

Open `http://localhost:4200/`. Run `npm test` for component tests and `npm run build` for a production build.

## Personalize

Edit `src/app/data/profile.data.ts` to update the email, GitHub/LinkedIn URLs, technology badges, reading count and titles, and interests. Replace the sample GitHub URL before publishing.

The supplied ZIP's 142 photos and 7 videos are optimized in `public/media/`; `src/app/data/media.data.json` is their manifest. Images are WebP and videos are MP4, with metadata stripped. To highlight specific media per section, copy entries into the `gym`, `caminadas` and `cats` arrays of that manifest (empty = the whole gallery is shown). To add more, place browser-ready files under `public/media/` and append their `type`, `src`, and `alt` to the `general` array (home page), or to one of the section arrays. The gallery lazy-loads images and reveals assets 12 at a time.

The anime list lives in `public/assets/anime/list.json` (loaded at runtime, no rebuild needed). To edit it, just modify that JSON file.

Edit `src/assets/i18n/es.json` and `src/assets/i18n/en.json` to change interface copy. Tailwind's class-based dark mode is configured in `tailwind.config.js`.

## Publish on GitHub Pages

1. Create an empty GitHub repository. From this project directory, initialize Git and push its contents:

   ```bash
   git init -b main
   git add .
   git commit -m "Build personal profile site"
   git remote add origin https://github.com/<your-user>/<your-repository>.git
   git push -u origin main
   ```

2. In the repository, open **Settings → Pages** and select **GitHub Actions** as the build and deployment source.
3. The included workflow builds the static site and deploys it automatically on every push to `main`. The public URL appears under **Settings → Pages**.

The workflow builds the static files from `dist/pablo-link-bio/browser`. Open Graph metadata is in `src/index.html`.
