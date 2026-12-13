# Everflame Core Docs

The docs for [Everflame Core](https://www.curseforge.com/minecraft/mc-mods/everflame-core), a NeoForge 1.21.1 mod
with extra fixes and features for the Everflame server.

Read them at https://alphasuckss.github.io/EverflameCore-Docs/.

The site is a static [SvelteKit](https://svelte.dev/) app, built to plain HTML and published to GitHub Pages.

## Pages

Every page is a Markdown file in `src/content/`. The folder sets the sidebar section (`features/`, `staff/`, or the
top level for "Start here"), and the front matter sets the title, description and order.

## Develop

Requires Node 18 or newer.

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

`npm run build` indexes the pages (`scripts/build-index.js`) and writes the site to `build/`.

## Deploy

A push to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it to GitHub Pages.

## License

All Rights Reserved, like the mod. See [LICENSE](LICENSE).
