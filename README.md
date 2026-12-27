# ogino-design-system

個人のデザインシステム。ポートフォリオ（カンプ v3.1）の Amber ＆ Slate をもとに、今後作る個人アプリの見た目を揃えるためのデザイントークンを管理する。

- トークンは [W3C DTCG 形式](https://www.designtokens.org/)の JSON で書く（`tokens/`）。
- [Style Dictionary](https://styledictionary.com/) で、CSS 変数と TypeScript の定数を生成する（`build/`）。
- Figma 側の変数: [Ogino Design System](https://www.figma.com/design/w9lHfjVDuxudNalrysP1ol)（core と portfolio の変数を同じ名前で持つ）
- Storybook（React ＋ Vite）で、トークンの一覧と使い方のルールを公開する。公開先: https://hiroogino.github.io/ogino-design-system/ （GitHub Pages を有効にしたあとに見られる。下の「Storybook」）
- UI コンポーネントは、このあと別の段階で追加する（設計判断・レビューはオーナー、実装と PR 作成は AI が担当）。いまは土台（トークンの生成と検査、Storybook の設定）だけ。

## 構成

トークンは3層に分けている（type は 2026-12-19 の H-9 で追加）。

| 層 | 置き場所 | 中身 | 生成物 |
|---|---|---|---|
| core | `tokens/core.json` | 全アプリ共通。余白、文字サイズ、行間、字間、ウェイト、角丸、影、線の太さ、モーション、サイズ | `build/css/core.css` |
| theme | `tokens/themes/<名前>.json` | アプリごと。色（primitive と semantic）、書体、文字ロール（typography） | `build/css/theme-<名前>.css` |
| type | `tokens/types/<名前>.json` | プロダクトの種類ごと（`media` / `portfolio` / `tool`）。枠線の太さ、硬い影、カードの角丸、見出しの書体、フッターの色。メディア型だけ本文の文字ロール上書きと `--media-body-measure` / `--media-paragraph-gap` も持つ | `build/css/type-<名前>.css` |

TypeScript の定数は、core と全テーマ・全タイプをまとめて `build/ts/tokens.ts` に出る。

```
tokens/
  core.json                  全アプリ共通
  themes/portfolio.json      portfolio（Amber ＆ Slate）
  types/media.json           メディア
  types/portfolio.json       ポートフォリオ
  types/tool.json            作業ツール
scripts/
  build-tokens.mjs           生成スクリプト（Style Dictionary の設定を含む）
  check-values.mjs           生成した CSS の値が JSON と一致するかの検査
  check-lint-rules.mjs       Stylelint のルールが違反を検出できるかの検査
  run-code-review.mjs        コードで判定できるレビュー観点を実行し、判定結果 JSON を出す
  verify-review-coverage.mjs 確認マトリクスと判定結果の1対1照合
  check-review-coverage.mjs  確認抜け検証の正常系・異常系テスト
build/                       生成物（コミットしてある。手で編集しない）
  css/core.css
  css/theme-portfolio.css
  css/type-media.css
  css/type-portfolio.css
  css/type-tool.css
  ts/tokens.ts
docs/ai-review-criteria.md   AI 出力レビュー基準
docs/figma-mcp-workflow.md   Figma MCP の作業手順（相談のうえ併用するとき）
docs/review-coverage-matrix.json  コード判定の確認マトリクス（対象 × 観点）
docs/weekly-docs-2026-12-27.md  2026-12-27 週次候補の文書反映メモ
.storybook/                  Storybook の設定（main.ts、preview.ts、書体の読み込み、Docs 用の CSS）
stories/                     Docs ページ（MDX）と、Docs 用の表示部品（_blocks/）
.github/workflows/storybook.yml  検査と Storybook のビルド、GitHub Pages への公開
DECISIONS.md                 判断の記録（AI が行ったことと、人の判断）
examples/lint-sample.css     Stylelint を通る CSS の書き方の見本
test/stylelint/bad.css       わざと違反している見本（ルールの検査用）
test/review-coverage/        確認抜け検証の正常系・異常系フィクスチャ
```

theme の semantic な色は、`color.bg.default`、`color.text.primary`、`color.accent.fill` のように、ブランドに依存しない名前にしている。別のテーマ（たとえば別ブランドのアプリ）は、同じ名前に別の値を当てる。

### テーマを追加する

`tokens/themes/` に JSON を1つ置いて、`npm run build:tokens` を実行する。スクリプトは変更しない。

- ファイル名がテーマ名になる（`solalu.json` → `build/css/theme-solalu.css`、`[data-theme="solalu"]`）。
- core のトークンは `{font.size.84}` のように参照できる。ファイルをまたいで解決される。
- semantic の名前は portfolio と同じにする。

## 使い方

CSS は **core → theme → type の順**に読み込む。theme の文字ロール（`--typography-*`）が core の変数（`--font-size-84` など）を参照しているため。

```
build/css/core.css             :root に core の CSS 変数
build/css/theme-portfolio.css  :where(:root), [data-theme="portfolio"] にテーマの CSS 変数
build/css/type-media.css       [data-product-type="media"] にタイプの CSS 変数（portfolio / tool も同じ）
```

タイプの CSS は `data-product-type` を付けた要素の中だけに効く。例: `<html data-theme="portfolio" data-product-type="media">`。

theme の CSS は、テーマを1つだけ使うアプリでは `:root` に効く。`<html data-theme="portfolio">` のように属性を付けると、その要素の中ではその属性のテーマが必ず勝つ（`:where(:root)` は詳細度が 0 のため）。1つのページで複数のテーマを使うときに使える。

### 値の形式

- 余白・文字サイズ・線の太さ: `16px`（rem には変換しない）
- 行間: 無単位（`1.4`）／ 字間: `em`（`0.06em`）／ 時間: 秒（`0.2s`）
- 色: 大文字の hex（`#EDA318`）
- アンバー `#EDA318` はボタンの塗り、塗りの強調、下線、サービスタイトルの装飾記号に使い、本文の文字には使わない（装飾記号は例外。H-9）。白い背景の上では装飾だけにして、意味のあるアイコンは Slate `#364456` の背景の上で使う（`docs/ai-review-criteria.md` の5）

### Next.js のアプリで使う

GitHub のリポジトリから依存として入れる。Mac でも Windows でも、ターミナル（PowerShell でもよい）で同じ。

```
npm install github:hiroogino/ogino-design-system
```

CSS は、ルートのレイアウト（`app/layout.tsx`）で読み込む。

```tsx
import "@hiroogino/ogino-design-system/css/core.css";
import "@hiroogino/ogino-design-system/css/theme-portfolio.css";
```

TypeScript の定数は `@hiroogino/ogino-design-system/tokens` から読み込む。`.ts` のまま配布しているので、`next.config` に次を足す。

```ts
const nextConfig = { transpilePackages: ["@hiroogino/ogino-design-system"] };
```

```ts
import { coreVars, themeVars } from "@hiroogino/ogino-design-system/tokens";

coreVars.space[16]; // "var(--space-16)"
themeVars.portfolio.color.accent.fill; // "var(--color-accent-fill)"
```

`coreValues` / `themeValues` は生の値（`"16px"` など）。スタイルには生の値ではなく `coreVars` / `themeVars`（`var(--…)`）を使う。

> 注意: Next.js のアプリへの組み込みは、まだ実際のアプリで試していない。最初に適用するときに、ここの手順で動くかを確認して直す。

### 静的 HTML のサイトで使う

CSS 変数のファイルだけを使う。TypeScript は要らない。

方法1（おすすめ）: `build/css/core.css` と `build/css/theme-portfolio.css` をサイトのフォルダーにコピーして、`<link>` で読み込む。外部サービスに依存せず、Basic 認証をかけたサイトでも同じように動く。

```html
<link rel="stylesheet" href="/css/core.css">
<link rel="stylesheet" href="/css/theme-portfolio.css">
```

方法2: GitHub のリポジトリから CDN（jsDelivr）経由で読み込む。タグを付けた版を指定する（例は未検証。リポジトリを公開してタグを打ってから確かめる）。

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/hiroogino/ogino-design-system@v0.1.0/build/css/core.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/hiroogino/ogino-design-system@v0.1.0/build/css/theme-portfolio.css">
```

読み込んだあと、CSS では `var(--space-16)`、`var(--color-bg-accent)` のように使う。

## 開発

Node.js 22 以上（LTS）と npm が必要。Mac でも Windows でも同じコマンド。

```
npm install
npm run build:tokens   # tokens/ の JSON から build/ を生成
npm run lint:css       # Stylelint で CSS を検査
npm run typecheck      # tokens.ts、Storybook の設定、Docs 部品の型を検査（tsconfig.json）
npm test               # 生成値の一致、Stylelint のルールの検査、確認抜け検証
npm run test:lint-rules  # Stylelint のルールが見本の違反を検出できるかの検査
npm run review:code    # コードで判定できる観点を実行し、判定結果 JSON を出す
npm run review:code -- --verify  # 判定したあと、確認マトリクスと1対1照合する
npm run verify:review-coverage -- --results <判定結果.json>  # 抜け・重複・未定義・根拠漏れ・不合格を検出する
npm run test:review-coverage  # 確認抜け検証の正常系・異常系と、コード判定の通し確認
npm run check          # 上のすべてを順に実行
npm run storybook      # Storybook を起動（http://localhost:6006）
npm run build-storybook  # storybook-static/ に公開用のファイルを作る
```

トークンを変えるときは、`tokens/` の JSON を直して `npm run build:tokens` を実行し、`build/` も一緒にコミットする。`build/` を手で編集しない。

### Storybook

公開 URL: https://hiroogino.github.io/ogino-design-system/ （GitHub Pages を有効にしたあとに見られる）

手元で見るには `npm install` のあと `npm run storybook`。

- Docs ページ（`stories/*.mdx`、日本語）: はじめに、Colors（アンバーの使い方、フォーカスリング、コントラスト比）、Typography、Spacing・Radius・Motion、AI 出力レビュー基準。
- トークンの表は `build/ts/tokens.ts` から作っている（`stories/_blocks/`）。値を手で書き写していないので、`npm run build:tokens` のあとはそのまま追従する。AI 出力レビュー基準のページは `docs/ai-review-criteria.md` をそのまま表示する。
- CSS は core、theme の順に `.storybook/preview.ts` で読み込む。ツールバーの「テーマ」で `<html data-theme>` を切り替える（いまはテーマが `portfolio` だけ）。
- 書体は Google Fonts から読み込む（`.storybook/preview-head.html`）。
- Docs 用の CSS（`.storybook/docs.css`）も Stylelint の対象。アンバーは文字に使わない。

#### コンポーネントのストーリーと args 表

ストーリー（`stories/**/*.stories.tsx`）を書くと、Storybook がコンポーネントの props の型を読んで、Docs の args 表（props・型・既定値・説明）と Controls を自動で作ります。

- コンポーネントの props の型は `export` しておく（例: `export type ButtonProps = ...`）。
- props の説明は、型の各項目の上に JSDoc（`/** ... */`）で書く。args 表の Description に出る。
- ユニオン型（`"primary" | "secondary"` など）は選択肢になる。
- ストーリーの meta は次の形にする。`component` を指定すると、そのコンポーネントの props が読まれる。

```tsx
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "./Button";

const meta = {
  title: "Components/Button",
  component: Button,
  tags: ["autodocs"],
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = { args: { children: "ボタン" } };
```

型を読むために、Storybook は TypeScript の compiler API を使います。TypeScript 7.0 にはそれが無いので、TypeScript 6 を別名で並べて入れています（`package.json` の `@typescript/native` = TypeScript 7、`typescript` = TypeScript 6）。`npm run typecheck` の `tsc` は TypeScript 7 のままです。エディター（VS Code など）は、既定では `typescript` という名前のパッケージ（TypeScript 6）の言語サービスを使うので、エディターでも TypeScript 7 を使いたいときは、エディター側で TypeScript のバージョンを選びます。

#### GitHub Pages への公開

`main` への push で、GitHub Actions（`.github/workflows/storybook.yml`）が `npm run check` と Storybook のビルドを行い、GitHub Pages に公開する。初回だけ手動の設定が要る。

1. リポジトリの Settings → Pages を開く。
2. Build and deployment の Source を **GitHub Actions** にする。
3. Actions タブで「Storybook」のワークフローを実行する（`main` に push するか、「Run workflow」）。

### Stylelint のルール

`docs/ai-review-criteria.md` の CSS の項目のうち、機械で検査できるものをルールにしている（`stylelint.config.mjs`）。

| 基準 | ルール |
|---|---|
| カンマ区切りの `rgba()` を禁止し、空白区切りにする | `color-function-notation: modern`、`color-function-alias-notation`、`alpha-value-notation: percentage` |
| メディアクエリーはレンジ構文 | `media-feature-range-notation: context`（`@media (width >= 768px)`） |
| 生の色（hex、色名、`rgb(54 68 86)`）を書かず、`var(--color-…)` を使う | `color-no-hex`、`color-named`、`declaration-property-value-disallowed-list`、`scale-unlimited/declaration-strict-value` |
| 生の数値（余白、文字、角丸、時間など）を書かず、`var(--…)` を使う | `scale-unlimited/declaration-strict-value`、`declaration-property-value-disallowed-list`（`transition` / `animation` の時間） |
| `transition` / `transition-property` に `all` を指定しない | `declaration-property-value-disallowed-list` |

機械で検査できない項目（ネスト記法を使う、`scroll()` / `view()` を使う、`<dialog>` を使うなど）は、人が `docs/ai-review-criteria.md` のチェックリストでレビューする。

### コード判定と確認抜け検証

OK / NG を数値・コードで決められる観点は、スクリーンショットではなくコードから判定する。AI の「全部確認した」には頼らず、確認マトリクス（`docs/review-coverage-matrix.json`）の対象 × 観点と、判定結果が1対1でそろったかをプログラムで確かめる。

```
npm run review:code -- --out review-results.json
npm run verify:review-coverage -- --results review-results.json
```

判定結果の各要素は `{ target, checkId, status, evidence, reason? }`。`status` は `pass` / `fail` / `na`。`pass` と `fail` は `evidence`、`na` は `reason` が必要。抜け、重複、未定義の target / checkId、根拠漏れ、`fail` が1件でもあれば、差分レポートを出して失敗する。

## ライセンス

MIT（`LICENSE`）。※ライセンスは提案として置いている。公開前に確定する。
