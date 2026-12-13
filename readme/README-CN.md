<p align="center">
  <img src="../assets/readme/logo.svg" width="56" height="56" alt="Trapar Waves logo">
</p>

<h1 align="center">Trapar Waves 官网</h1>

<p align="center">
  <a href="https://trapar-waves.github.io/website/">https://trapar-waves.github.io/website/</a>
</p>

<p align="center">
  <a href="../README.md">English</a> |
  <strong>中文</strong> |
  <a href="./README-JP.md">日本語</a> |
  <a href="./README-RU.md">Русский</a>
</p>

[English](../README.md) | **中文** | [日本語](./README-JP.md) | [Русский](./README-RU.md)

> 展示 Trapar Waves 全部模板的站点：目录、文档、在线演示与构建状态。

## 在线地址

- 官网 — https://trapar-waves.github.io/website/
- 文档 — https://trapar-waves.github.io/website/docs/
- 每个模板都有独立页面 — https://trapar-waves.github.io/website/templates/react-tailwind/

## 特性

- **模板目录**：11 个模板，支持分类筛选，展示 GitHub 星标与 npm 下载量。
- **模板详情页**：截图、安装命令、信息表与同类模板。
- **文档页**：快速开始、CLI 工作方式、环境要求与常见问题。
- **双语页面**：每个路由都有英文（`/`）与中文（`/zh/`）版本，并用 `hreflang` 互相指向。
- **纯静态输出**：Astro 预渲染全部页面，GitHub Pages 直接托管。
- **内置 SEO**：canonical、Open Graph 与 Twitter 卡片、每个模板独立的 OG 图、sitemap 与 `robots.txt`。
- **明暗主题**：加载无闪烁，并且尊重 `prefers-reduced-motion`。

## 技术栈

| 层 | 选择 |
| --- | --- |
| 框架 | Astro 7（静态输出） |
| 样式 | Tailwind CSS 4 |
| 语言 | TypeScript |
| 站点地图 | `@astrojs/sitemap`（含 i18n alternate） |
| 字体 | Space Grotesk、Inter、JetBrains Mono（Fontsource） |

## 快速开始

```bash
pnpm install
pnpm dev      # http://localhost:4321/website/
```

```bash
pnpm build    # 产物在 dist/
pnpm preview  # 本地预览 dist/
```

需要 Node.js ≥ 24。

## 项目结构

```
src/
├── components/     # Header、Hero、TemplateCard、Footer 与各页面区块
├── data/           # templates.ts —— 模板元数据的唯一来源
├── layouts/        # Layout.astro —— meta、OG、hreflang、JSON-LD
├── lib/            # GitHub/npm 数据抓取、URL 辅助、格式化
├── pages/          # index、docs、templates/[id]、404 及 /zh 镜像
└── styles/         # global.css —— 品牌色与主题变量
public/             # logo、favicon、manifest、OG 图、截图
```

## 模板

| 模板 | 技术栈 | 演示 |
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

生成任意模板：

```bash
pnpm create trapar-waves
```

## 使用清单

想把本站改成自己的模板集合？

- [ ] 修改 `astro.config.mjs` 中的 `site` 与 `base`。
- [ ] 替换 `src/data/templates.ts` 里的条目。
- [ ] 替换 `public/` 中的资产（logo、favicon、OG 图、截图）。
- [ ] 检查 `src/styles/global.css` 中的品牌色变量。
- [ ] 把 `.github/workflows/deploy.yml` 指向你的仓库。
- [ ] 更新 `LICENSE` 与 `package.json` 中的版权人与作者。

## 贡献

欢迎在 [Trapar-waves/website](https://github.com/Trapar-waves/website/issues) 提交 issue 与 PR。通用约定见[组织主页](https://github.com/Trapar-waves)。

## 许可证

MIT License © 2025 Trapar Waves —— 见 [LICENSE](../LICENSE)。

## 作者

Rikka — [admin@rikka.cc](mailto:admin@rikka.cc) — https://github.com/Muromi-Rikka

## 链接

- 仓库 — https://github.com/Trapar-waves/website
- Issues — https://github.com/Trapar-waves/website/issues
- Discussions — https://github.com/Trapar-waves/create-trapar-waves/discussions
- 官网 — https://trapar-waves.github.io/website/
- 文档 — https://trapar-waves.github.io/website/docs/

---

名字取自《交响诗篇》中的 trapar 波——我们只是造一些能乘上它们的模板。
