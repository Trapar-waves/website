<p align="center">
  <img src="../assets/readme/logo.svg" width="56" height="56" alt="Trapar Waves logo">
</p>

<h1 align="center">Trapar Waves ウェブサイト</h1>

<p align="center">
  <a href="https://trapar-waves.github.io/website/">https://trapar-waves.github.io/website/</a>
</p>

<p align="center">
  <a href="../README.md">English</a> |
  <a href="./README-CN.md">中文</a> |
  <strong>日本語</strong> |
  <a href="./README-RU.md">Русский</a>
</p>

[English](../README.md) | [中文](./README-CN.md) | **日本語** | [Русский](./README-RU.md)

> Trapar Waves のテンプレートを紹介するサイト：カタログ、ドキュメント、ライブデモ、ビルド状況。

## サイト

- ウェブサイト — https://trapar-waves.github.io/website/
- ドキュメント — https://trapar-waves.github.io/website/docs/
- 各テンプレートの個別ページ — https://trapar-waves.github.io/website/templates/react-tailwind/

## 特徴

- **カタログ**：11 個のテンプレートをカテゴリで絞り込み、GitHub スター数と npm ダウンロード数を表示。
- **テンプレートページ**：スクリーンショット、インストールコマンド、情報表、関連テンプレート。
- **ドキュメント**：クイックスタート、CLI の動作、必要環境、トラブルシューティング。
- **二言語**：すべてのルートが英語（`/`）と中国語（`/zh/`）で存在し、`hreflang` で相互参照。
- **静的出力**：Astro が全ページを事前生成し、GitHub Pages がそのまま配信。
- **SEO 内蔵**：canonical、Open Graph / Twitter カード、テンプレートごとの OG 画像、sitemap、`robots.txt`。
- **ライト／ダークテーマ**：読み込み時のちらつきなし、`prefers-reduced-motion` に対応。

## 技術スタック

| レイヤー | 採用 |
| --- | --- |
| フレームワーク | Astro 7（静的出力） |
| スタイル | Tailwind CSS 4 |
| 言語 | TypeScript |
| サイトマップ | `@astrojs/sitemap`（i18n alternate 付き） |
| フォント | Space Grotesk、Inter、JetBrains Mono（Fontsource） |

## はじめに

```bash
pnpm install
pnpm dev      # http://localhost:4321/website/
```

```bash
pnpm build    # 出力は dist/
pnpm preview  # dist/ をローカルで確認
```

Node.js ≥ 24 が必要です。

## プロジェクト構成

```
src/
├── components/     # Header、Hero、TemplateCard、Footer、各セクション
├── data/           # templates.ts —— テンプレート情報の唯一の出典
├── layouts/        # Layout.astro —— meta、OG、hreflang、JSON-LD
├── lib/            # GitHub/npm 取得、URL ヘルパー、整形
├── pages/          # index、docs、templates/[id]、404、/zh ミラー
└── styles/         # global.css —— ブランドカラーとテーマ変数
public/             # ロゴ、favicon、manifest、OG 画像、スクリーンショット
```

## テンプレート

| テンプレート | スタック | デモ |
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

任意のテンプレートを生成：

```bash
pnpm create trapar-waves
```

## チェックリスト

このサイトを自分のテンプレート集に作り替える場合：

- [ ] `astro.config.mjs` の `site` と `base` を変更する。
- [ ] `src/data/templates.ts` のエントリを差し替える。
- [ ] `public/` のアセット（ロゴ、favicon、OG 画像、スクリーンショット）を差し替える。
- [ ] `src/styles/global.css` のブランドトークンを見直す。
- [ ] `.github/workflows/deploy.yml` を自分のリポジトリに向ける。
- [ ] `LICENSE` と `package.json` の著作権者・作者を更新する。

## コントリビュート

issue と pull request は [Trapar-waves/website](https://github.com/Trapar-waves/website/issues) で歓迎します。共通の規約は[オーガニゼーション](https://github.com/Trapar-waves)にあります。

## ライセンス

MIT License © 2025 Trapar Waves —— [LICENSE](../LICENSE) を参照。

## 作者

Rikka — [admin@rikka.cc](mailto:admin@rikka.cc) — https://github.com/Muromi-Rikka

## リンク

- リポジトリ — https://github.com/Trapar-waves/website
- Issues — https://github.com/Trapar-waves/website/issues
- Discussions — https://github.com/Trapar-waves/create-trapar-waves/discussions
- ウェブサイト — https://trapar-waves.github.io/website/
- ドキュメント — https://trapar-waves.github.io/website/docs/

---

名前は『エウレカセブン』のトラパー・ウェイヴに由来しています。
