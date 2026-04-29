# e9e.me

A small, static landing page for **e9e.me**.

## Tech stack

| Layer        | Choice                          | Why                                                                 |
| ------------ | ------------------------------- | ------------------------------------------------------------------- |
| Framework    | [Astro](https://astro.build) 5  | Builds to plain HTML; ships **zero JS by default** for fast loads.  |
| Styling      | [Tailwind CSS](https://tailwindcss.com) v4 | Utility-first, tiny prod CSS, no config file needed.       |
| Language     | TypeScript (strict)             | Type safety in components without ceremony.                         |
| Web server   | nginx (alpine)                  | ~50 MB final image, gzip + long-lived caching for hashed assets.    |
| Container    | Multi-stage Docker              | Build deps stay out of the runtime image.                           |

If you later want interactivity, Astro lets you drop in React / Svelte / Vue
"islands" without changing the rest of the site.

## Local development

```bash
npm install
npm run dev          # http://localhost:4321
```

Other scripts:

```bash
npm run build        # → ./dist  (static site)
npm run preview      # serve ./dist locally
```

## Run with Docker

Build and run:

```bash
docker build -t e9e-site .
docker run --rm -p 8080:80 e9e-site
# open http://localhost:8080
```

The runtime image is `nginx:1.27-alpine` serving the contents of `dist/`.

## Project layout

```
.
├── public/              # static assets copied as-is (favicon, etc.)
├── src/
│   ├── layouts/         # shared page shell
│   ├── pages/           # routes — index.astro is the homepage
│   └── styles/          # Tailwind entry
├── astro.config.mjs
├── Dockerfile
└── nginx.conf
```

## Customizing

- Copy lives in `src/pages/index.astro`.
- Brand color (currently `sky-400`) and dark palette are tweakable inline; if
  you want to centralize, add tokens under `@theme { ... }` in
  `src/styles/global.css`.
- Replace `public/favicon.svg` with your own.
