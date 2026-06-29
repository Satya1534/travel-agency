# 旅の音 (Tabi no Oto)

日本国内をゆっくり旅するための、架空の旅行会社サイトです。
Next.js (App Router) + Tailwind CSS で構築しています。

A Japanese-language travel agency website, built as a learning/portfolio
project with Next.js (App Router) and Tailwind CSS — modeled on the
structure of https://chair-jap.vercel.app/ (header/nav, hero, features,
about, contact, footer with newsletter) but with original travel content,
copy, and visual design.

## 構成 / Pages

- `/` — ホーム（ヒーロー、出発案内ボード、特徴、プラン抜粋、Aboutティーザー）
- `/plans` — 旅のプラン一覧（季節フィルター付き）
- `/about` — 私たちについて（沿革、価値観）
- `/contact` — お問い合わせ（フォーム）
- `/privacy`, `/terms` — プライバシーポリシー・利用規約

## セットアップ / Setup

```bash
npm install
npm run dev
```

ブラウザで http://localhost:3000 を開いてください。

### 本番ビルド / Production build

```bash
npm run build
npm run start
```

## 技術スタック / Stack

- **Next.js 14** (App Router, JavaScript — no TypeScript)
- **Tailwind CSS 3** with custom design tokens (`tailwind.config.js`)
- **next/font** — Shippori Mincho (display) + Noto Sans JP (body), loaded
  from Google Fonts at build time
- **next/image** — images are hotlinked from Unsplash via
  `images.unsplash.com` (configured in `next.config.js`). Swap in your own
  images by replacing the `image` URLs in `src/data/plans.js` and the
  `Image` `src` props in each page.

## カスタマイズのヒント / Customization notes

- 会社名・コピー・連絡先はすべて `src/components/Header.js`,
  `src/components/Footer.js`, and each `src/app/**/page.js` ファイル内の
  日本語テキストを直接編集してください。
- プラン（旅行商品）のデータは `src/data/plans.js` に一元管理されています。
  ここに項目を追加するだけで、ホームとプラン一覧の両方に反映されます。
- 配色やフォントは `tailwind.config.js` の `theme.extend` と
  `src/app/layout.js` のフォント読み込み部分で管理しています。
