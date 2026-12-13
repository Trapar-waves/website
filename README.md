<p align="center">
  <img src="./assets/readme/logo.svg" width="56" height="56" alt="Trapar Waves logo">
</p>

<h1 align="center">Trapar Waves Website</h1>

<p align="center">
  <a href="https://trapar-waves.github.io/website/"><img src="https://img.shields.io/github/actions/workflow/status/trapar-waves/website/deploy.yml?label=deploy&logo=github-pages&logoColor=white" alt="Deploy"></a>
  <img src="https://img.shields.io/badge/license-MIT-4F46E5" alt="License: MIT">
  <img src="https://img.shields.io/badge/Astro-7-FF5D01?logo=astro&logoColor=white" alt="Astro 7">
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4">
</p>

<p align="center">
  <strong>English</strong> |
  <a href="./readme/README-CN.md">中文</a> |
  <a href="./readme/README-JP.md">日本語</a> |
  <a href="./readme/README-RU.md">Русский</a>
</p>

**English** | [中文](./readme/README-CN.md) | [日本語](./readme/README-JP.md) | [Русский](./readme/README-RU.md)

> Showcase for Trapar Waves templates: catalog, docs, live demos, and build status.

## Live site

- Website — https://trapar-waves.github.io/website/
- Docs — https://trapar-waves.github.io/website/docs/
- Every template has its own page — https://trapar-waves.github.io/website/templates/react-tailwind/

## Features

- **Catalog** of all 11 templates with category filters, GitHub stars, and npm downloads.
- **Template pages** with screenshots, install command, facts table, and related templates.
- **Docs page** covering quick start, how the CLI works, requirements, and troubleshooting.
- **Bilingual pages** — every route exists in English (`/`) and Chinese (`/zh/`), with `hreflang` links between them.
- **Static output** — Astro prerenders every page; GitHub Pages serves plain HTML.
- **SEO built in** — canonical URLs, Open Graph and Twitter cards, per-template OG images, sitemap, and `robots.txt`.
- **Light and dark themes** with no flash on load, and `prefers-reduced-motion` respected throughout.

## Tech Stack

| Layer | Choice |
| --- | --- |
| Framework | Astro 7 (static output) |
| Styling | Tailwind CSS 4 |
| Language | TypeScript |
| Sitemap | `@astrojs/sitemap` with i18n alternates |
| Type | Space Grotesk, Inter, JetBrains Mono via Fontsource |

## Getting Started

```bash
pnpm install
pnpm dev      # http://localhost:4321/website/
```

```bash
pnpm build    # static output in dist/
pnpm preview  # serve dist/ locally
```

Node.js ≥ 24 is required.

## Project Structure

```
src/
├── components/     # Header, Hero, TemplateCard, Footer, page sections
├── data/           # templates.ts — the single source of template metadata
├── layouts/        # Layout.astro — meta, OG, hreflang, JSON-LD
├── lib/            # GitHub/npm fetchers, URL helpers, formatters
├── pages/          # index, docs, templates/[id], 404, and /zh mirrors
└── styles/         # global.css — brand colors and theme variables
public/             # logo, favicons, manifest, OG images, screenshots
```

## Templates

| Template | Stack | Demo |
| --- | --- | --- |
| `react-tailwind` | React 19 · Tailwind CSS 4 · Rsbuild | [demo](https://trapar-waves.github.io/react-tailwind/) |
| `react-mantine-tailwind` | React · Mantine · Tailwind CSS | [demo](https://trapar-waves.github.io/react-mantine-tailwind/) |
| `react-tanstack` | React · TanStack Router · TanStack Query | [demo](https://trapar-waves.github.io/react-tanstack/) |
| `react-antd-pro` | React · Ant Design Pro · Rsbuild | [demo](https://trapar-waves.github.io/react-antd-pro/) |
| `react-three-maplibre` | React Three Fiber · MapLibre · AntV L7 | [demo](https://trapar-waves.github.io/react-three-maplibre/) |
| `react-visgl-maplibre` | Deck.gl · MapLibre · React | [demo](https://trapar-waves.github.io/react-visgl-maplibre/) |
| `vue-tailwind` | Vue 3 · Tailwind CSS 4 · Rsbuild | [demo](https://trapar-waves.github.io/vue-tailwind/) |
| `cli-template` | TypeScript · tsup · consola | — |
| `captain` | TypeScript · Rslib | — |
| `create-trapar-waves` | TypeScript · Node.js | — |
| `llm-template` | Vercel AI SDK · Zod · Vitest | — |

Scaffold any of them with:

```bash
pnpm create trapar-waves
```

## Checklist

Forking this site for your own template collection?

- [ ] Update `site` and `base` in `astro.config.mjs`.
- [ ] Replace the entries in `src/data/templates.ts`.
- [ ] Swap the assets in `public/` (logo, favicons, OG images, screenshots).
- [ ] Review the brand tokens in `src/styles/global.css`.
- [ ] Point `.github/workflows/deploy.yml` at your repository.
- [ ] Update the license holder and author in `LICENSE` and `package.json`.

## Contributing

Issues and pull requests are welcome at [Trapar-waves/website](https://github.com/Trapar-waves/website/issues). Shared conventions live in the [organization profile](https://github.com/Trapar-waves).

## License

MIT License © 2025 Trapar Waves — see [LICENSE](./LICENSE).

## Author

Rikka — [admin@rikka.cc](mailto:admin@rikka.cc) — https://github.com/Muromi-Rikka

## Links

- Repository — https://github.com/Trapar-waves/website
- Issues — https://github.com/Trapar-waves/website/issues
- Discussions — https://github.com/Trapar-waves/create-trapar-waves/discussions
- Website — https://trapar-waves.github.io/website/
- Docs — https://trapar-waves.github.io/website/docs/

---

Named after the trapar waves of Eureka Seven — we just build templates that ride them.
