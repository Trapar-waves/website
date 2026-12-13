<p align="center">
  <img src="../assets/readme/logo.svg" width="56" height="56" alt="Trapar Waves logo">
</p>

<h1 align="center">Сайт Trapar Waves</h1>

<p align="center">
  <a href="https://trapar-waves.github.io/website/">https://trapar-waves.github.io/website/</a>
</p>

<p align="center">
  <a href="../README.md">English</a> |
  <a href="./README-CN.md">中文</a> |
  <a href="./README-JP.md">日本語</a> |
  <strong>Русский</strong>
</p>

[English](../README.md) | [中文](./README-CN.md) | [日本語](./README-JP.md) | **Русский**

> Витрина шаблонов Trapar Waves: каталог, документация, живые демо и статус сборки.

## Сайт

- Сайт — https://trapar-waves.github.io/website/
- Документация — https://trapar-waves.github.io/website/docs/
- У каждого шаблона своя страница — https://trapar-waves.github.io/website/templates/react-tailwind/

## Возможности

- **Каталог** из 11 шаблонов с фильтром по категориям, звёздами GitHub и загрузками npm.
- **Страницы шаблонов**: скриншоты, команда установки, таблица характеристик и похожие шаблоны.
- **Документация**: быстрый старт, работа CLI, требования и решение проблем.
- **Два языка**: каждый маршрут существует на английском (`/`) и китайском (`/zh/`), связаны через `hreflang`.
- **Статический вывод**: Astro предрендерит все страницы, GitHub Pages отдаёт готовый HTML.
- **SEO из коробки**: canonical, карточки Open Graph и Twitter, отдельные OG-изображения, sitemap и `robots.txt`.
- **Светлая и тёмная темы** без мигания при загрузке, с поддержкой `prefers-reduced-motion`.

## Стек технологий

| Слой | Выбор |
| --- | --- |
| Фреймворк | Astro 7 (статический вывод) |
| Стили | Tailwind CSS 4 |
| Язык | TypeScript |
| Карта сайта | `@astrojs/sitemap` с i18n alternate |
| Шрифты | Space Grotesk, Inter, JetBrains Mono через Fontsource |

## Начало работы

```bash
pnpm install
pnpm dev      # http://localhost:4321/website/
```

```bash
pnpm build    # результат в dist/
pnpm preview  # локальный просмотр dist/
```

Требуется Node.js ≥ 24.

## Структура проекта

```
src/
├── components/     # Header, Hero, TemplateCard, Footer и секции страниц
├── data/           # templates.ts — единственный источник метаданных шаблонов
├── layouts/        # Layout.astro — meta, OG, hreflang, JSON-LD
├── lib/            # загрузка данных GitHub/npm, URL-хелперы, форматирование
├── pages/          # index, docs, templates/[id], 404 и зеркала /zh
└── styles/         # global.css — фирменные цвета и переменные темы
public/             # логотип, favicon, manifest, OG-изображения, скриншоты
```

## Шаблоны

| Шаблон | Стек | Демо |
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

Создать любой из них:

```bash
pnpm create trapar-waves
```

## Чек-лист

Хотите сделать такой же сайт для своих шаблонов?

- [ ] Измените `site` и `base` в `astro.config.mjs`.
- [ ] Замените записи в `src/data/templates.ts`.
- [ ] Замените ассеты в `public/` (логотип, favicon, OG-изображения, скриншоты).
- [ ] Проверьте фирменные токены в `src/styles/global.css`.
- [ ] Направьте `.github/workflows/deploy.yml` на свой репозиторий.
- [ ] Обновите правообладателя и автора в `LICENSE` и `package.json`.

## Участие

Issues и pull request'ы приветствуются в [Trapar-waves/website](https://github.com/Trapar-waves/website/issues). Общие правила — в [профиле организации](https://github.com/Trapar-waves).

## Лицензия

MIT License © 2025 Trapar Waves — см. [LICENSE](../LICENSE).

## Автор

Rikka — [admin@rikka.cc](mailto:admin@rikka.cc) — https://github.com/Muromi-Rikka

## Ссылки

- Репозиторий — https://github.com/Trapar-waves/website
- Issues — https://github.com/Trapar-waves/website/issues
- Discussions — https://github.com/Trapar-waves/create-trapar-waves/discussions
- Сайт — https://trapar-waves.github.io/website/
- Документация — https://trapar-waves.github.io/website/docs/

---

Название вдохновлено волнами трапар из «Эврики 7» — мы просто делаем шаблоны, которые на них катаются.
