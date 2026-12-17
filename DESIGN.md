# DESIGN.md（ひな型）— Ogino Design System

> 状態: **ひな型（レビュー前）**。オーナーの確認を受けてからリポジトリへ入れる。
> このファイルには生の値（色の hex、px、rem、秒数など）を書かない。値は必ず正本を参照する。

## 1. このファイルの役割と正本

- AI エージェントが UI の実装・レビューを始める前に、**最初に読む全体地図**。
- ここには「どのトークン・部品を、何のために使うか」「何をしてはいけないか」だけを書く。
- **値の正本は `tokens/`（DTCG JSON）**。そこから生成した `build/` が、コードで使う値と CSS 変数名の正本。
- このファイルと正本の内容が食い違ったら、**正本を優先**し、食い違いをオーナーに報告する。

| 正本・参照先 | 内容 |
|---|---|
| `tokens/core.json` | 全アプリ共通のトークン（値の正本） |
| `tokens/themes/portfolio.json` | portfolio テーマのトークン（値の正本） |
| `build/css/core.css` | core の CSS 変数（生成物。手で編集しない） |
| `build/css/theme-portfolio.css` | portfolio テーマの CSS 変数（生成物。手で編集しない） |
| `build/ts/tokens.ts` | TypeScript の定数（生成物。スタイルには `coreVars` / `themeVars` を使い、生の値を持つ `coreValues` / `themeValues` は使わない） |
| `docs/ai-review-criteria.md` | AI 出力レビュー基準（実装方針とチェックリスト） |
| 共有スキル `ai-slop` | デザインレビュー（AI slop防止）。UI 作成・改修・レビューの前に必ず読む |
| `DECISIONS.md` | 判断の記録（誰が何を決めたか、判断待ちの項目） |
| `README.md` | 構成、読み込み方、コマンド |
| `stylelint.config.mjs` / `examples/lint-sample.css` | 機械検査のルールと、通る CSS の書き方の見本 |
| Storybook | https://hiroogino.github.io/ogino-design-system/ （トークン一覧、Colors、Typography、AI 出力レビュー基準） |
| Figma | [Ogino Design System](https://www.figma.com/design/w9lHfjVDuxudNalrysP1ol)（変数、Components ページ） |
| デザインの基準 | ポートフォリオのカンプ v3.1（Amber ＆ Slate）。2026-12-17 に、オーナーが承認した方向「C+A 明朝・SP-3」に合わせて角丸の段階と見出しの書体を更新した（カンプの改訂は別途） |

## 2. 役割分担と変更ルール

- **コンポーネントはオーナー（人）が書く。土台（トークン生成、検査、Storybook の設定）と監査は AI が担当する。**
- AI は次のことを**勝手にしない**。
  - 新しいトークン、生の値、影、角丸、書体スタイル（文字ロール）の追加
  - 既存トークンの値の変更、近い値どうしの統合
  - 確定済みの部品・デザイン判断の変更
  - 進め方や方針の変更
- トークンや部品の追加・変更が必要だと思ったら、**理由と案をオーナーに提案し、承認を得てから**行う。承認された変更は `DECISIONS.md` に記録する。
- 段階にない値が必要になったら、まず既存トークンで表せないかを確認し、それでも必要ならトークンへの追加を検討する案として出す。
- AI が自分で決めてよいのは、元に戻せる細かい作業だけ。判断に迷ったら、止まってオーナーに聞く。
- **未確定の部品・レイアウト・図表をその場で作らない。** 6章「確定しているもの／まだ無いもの」で「まだ無い」に該当するものが必要になったら、実装のときに勝手に自作せず、**先に Figma 等でデザインを起こし、主要状態と画面幅（デスクトップ・タブレット・スマホ）の見え方を含めてオーナーの確認・承認を得てから**実装に進む。
- **文章の禁止だけで済ませず、選択肢と検査で防ぐ。** 守るべきルール（例：Amber を文字に使わない、例外は3か所まで）と、それを実現する仕組み（部品の選択肢を絞ること、自動検査にかけること）を分けて考える。ルールに禁止と書いてあっても、部品の選択肢（variant）に使ってはいけない形が残っていると AI が選んでしまうため、使ってはいけない選択肢は部品から外し、機械で判定できるものは自動検査に落とす。
- UI の作成・変更・レビューの前には、必ず共有スキル `ai-slop`（デザインレビュー）と `docs/ai-review-criteria.md` を読む。

## 3. トークンの構造とテーマ

### 2層構造

| 層 | 置き場所 | 中身 |
|---|---|---|
| core | `tokens/core.json` | 全アプリ共通。余白、文字サイズ、ウェイト、行間、字間、角丸、影、線、モーション、サイズ |
| theme | `tokens/themes/<名前>.json` | アプリごと。色（primitive と semantic）、書体、文字ロール（typography） |

- テーマは現在 `portfolio` だけ。今後 `solalu`（SOLALU GALLERY）などを追加する予定。
- テーマを追加するときは `tokens/themes/` に JSON を置き、semantic の名前は portfolio と同じにする（README「テーマを追加する」）。追加はオーナーの承認を得てから行う。

### 読み込み順

- CSS は **core → theme の順**で読み込む。theme の文字ロールが core の変数を参照しているため。
- theme の CSS は、テーマを1つだけ使うアプリでは `:root` に効く。`<html data-theme="portfolio">` のように属性を付けると、その中ではそのテーマが必ず勝つ。

### primitive と semantic

- 色は **semantic（役割の名前）を使う**。例: `var(--color-bg-default)`、`var(--color-text-primary)`。
- **primitive（`--color-primitive-*`）は直接使わない。** primitive は semantic が参照するための素材。
- semantic の名前はブランドに依存しない。テーマが変わっても同じ名前で別の値が当たる。

### 変数名の対応

- JSON のパスを kebab-case にしたものが CSS 変数名になる（例: `color.bg.default` → `--color-bg-default`）。
- 文字ロールは `--typography-<ロール>-font-family`、`-font-weight`、`-font-size`、`-line-height`、`-letter-spacing` に分かれて出る（そのロールが持つ項目だけ）。

## 4. ブランド・ビジュアルの重要ルール

### Amber（`color.accent.*`、`color.bg.accent`）

- Amber は**塗りと線だけ**に使い、**文字には使わない**。
- **白い背景（`color.bg.default`）の上の Amber は装飾だけ**（区切り線、塗りのアクセントなど）。意味を持つアイコンや状態表示には使わない。
- **意味を持つ Amber のアイコンは Slate の背景（`color.bg.inverse`）の上で使う。**
- 承認済みの装飾の例外は次の3か所だけ。**広げない。** 広げるときはオーナーの承認を得て `DECISIONS.md` に残す。
  1. FAQ の開いた項目の chevron-up（`color.accent.icon`）
  2. WorkCard の開いた行の arrow-right（`color.accent.icon`）
  3. ナビ項目の Hover / Active の下線（`color.accent.line`）
- 例外の3か所では、状態や意味が Amber 以外（アイコンの向き、背景色、文字色、番号の色、ラベルの太さ）でも伝わるため、Amber を装飾として扱う。

### フォーカスリング

- `:focus-visible` のスタイルを必ず用意し、フォーカスが見えるようにする。
- 色: 通常の背景では Slate（`color.border.focus`）。**Slate の背景（`color.bg.inverse`）の上では Amber（`color.border.focus-inverse`）**。
- 太さ: `border.width.focus`。要素との隙間: **`border.offset.focus`**（`outline-offset` に使う）。
- 書き方: `outline: var(--border-width-focus) solid var(--color-border-focus); outline-offset: var(--border-offset-focus);`（Slate の背景では色を `var(--color-border-focus-inverse)` にする）。
- 隙間 `border.offset.focus` は、リーダー（AI）の判断で入れたもので、取り消し可（オーナーの承認待ち）。変更されたらこの記述も直す。

### 角丸・影

- 角丸は core の段階（`radius.none`、`radius.2`、`radius.4`、`radius.full`）だけを使う。**影なし**（`shadow.none`）。
- portfolio テーマでは、用途ごとの角丸を theme の `radius.*` で決める。タグは `radius.tag`、ボタンなどの操作部品は `radius.control`、円形のプロフィール写真は `radius.avatar`。それ以外で角丸を付けない部品は core の `radius.none` を使う。
- 段階にない角丸や、影を新しく足さない。1辺だけの境界線と角丸を組み合わせたカード装飾もしない。
- 2026-12-17、オーナーが承認した方向「C+A 明朝・SP-3」に合わせて、角丸の段階を足した（`DECISIONS.md` を参照）。

### 書体・文字

- 書体は4種類。日本語の本文・ボタンは `font.family.jp`、英語ステートメントや大きな数字は `font.family.latin`、ラベル・番号・メタ情報は `font.family.mono`、portfolio の見出しは `font.family.serif`（Noto Serif JP。2026-12-17 追加）。
- 見出しの文字ロール（`display-hero`、`heading-*`）は `font.family.serif` を使う。欧文の大きな表示（`display-contact`、`display-numeral`）は `font.family.latin` のまま。
- 文字は、できるだけ**文字ロール（`typography.*`）**を使い、書体・ウェイト・サイズ・行間・字間をばらばらに組み合わせない。
- 日本語に欧文の文字組みを当てない。和文の字間は指定なしか詰めで、字間を広げるのは等幅のラベルだけ。語の途中で改行しない。
- 文字の色に Amber を使わない。

### 動き（モーション）

- 時間・イージング・移動量・不透明度は `motion.*` のトークンを使う。
- ホバー時の移動量は `motion.distance.hover-max` を超えない。
- スクロール連動の演出は `animation-timeline: scroll()` / `view()` を使い、JS で自作しない。未対応ブラウザーでも演出なしで成り立つようにする。

### デザインの方向

- 紫グラデーション、半透明カード、ベージュ背景＋赤茶の明朝体など、AI 製デザインの定番に寄せない。
- 絵文字の乱発、お決まりの色のラベル、根拠のない数値の羅列をしない。同じ情報を繰り返さない。

### `portfolio` テーマ専用の装飾（他サイトへの持ち込み禁止）

次の表現は、ポートフォリオ（`portfolio` テーマ）の「設計図＋読みもの」という文脈に合わせた**専用ルール**であり、データ可視化サイトや別用途の Web アプリなど**ほかのサイトには持ち込まない**。

- 方眼の背景（ファーストビューの方眼およびフェードアウト演出）
- 両端に「+」を付けた区切り罫線、寸法線風の細い線
- 章番号と英語ラベルの併記、図番号（`FIG.` 等）の装飾的な付与
- 見出しの明朝体（`font.family.serif`）

ほかのサイトで装飾や見出し書体が必要な場合は、そのサイトの目的に合わせて別途オーナーの確認を取る。

## 5. トークンカテゴリ別の用途と命名

値は書かない。値と段階の一覧は `build/css/` と Storybook を見る。

### core（`build/css/core.css`）

| カテゴリ | CSS 変数 | 用途 |
|---|---|---|
| 余白 | `--space-*` | margin、padding、gap など。基準の段階に、カンプ由来の外れ値と Hero のスペーサーも含む |
| 文字サイズ | `--font-size-*` | 文字の大きさ。モバイルカンプの値も含む |
| ウェイト | `--font-weight-*` | `extralight` / `light` / `regular` / `medium` / `bold` |
| 行間 | `--font-line-height-*` | 用途名で並ぶ（`base`、`body`、`lead`、`chapter` など）。`*-mobile` はモバイル用。`auto` はボタンや Nav など |
| 字間 | `--font-letter-spacing-*` | 詰める（`tight*`）、指定なし（`normal`）、等幅ラベル用（`mono-*`）など。`*-mobile` はモバイル用 |
| 角丸 | `--radius-none` / `--radius-2` / `--radius-4` / `--radius-full` | 角丸の段階。`none` は角丸なし、`full` は完全な円・カプセル。どの部品に使うかはテーマ側で決める |
| 影 | `--shadow-none` | 影なし |
| 線の太さ | `--border-width-default` / `-icon-stroke` / `-focus` | 区切り線・罫線・タグ枠、アイコンの線、フォーカスリングの太さ |
| フォーカスの隙間 | `--border-offset-focus` | フォーカスリングと要素の間の隙間 |
| モーションの時間 | `--motion-duration-hover` / `-hover-slow` / `-count-up-min` / `-count-up-max` | ホバー、FAQ の開閉・スクロール、カウントアップの下限・上限 |
| イージング | `--motion-easing-out` / `-emphasis` | 標準の動き、カウントアップなど強調する動き |
| 移動量・不透明度 | `--motion-distance-hover-max` / `--motion-opacity-dimmed` | ホバー時の移動量の上限、リスト行ホバー時に他の行を薄くする不透明度 |
| サイズ | `--size-canvas-*` / `--size-gutter-*` / `--size-container-desktop` | カンプの画面幅、左右余白、本文の最大幅 |
| ブレークポイント | （なし） | トークンに入れない方針。切り替え幅は実装のときに決め、決まったら記録する |

### theme（`build/css/theme-portfolio.css`）

| カテゴリ | CSS 変数 | 用途 |
|---|---|---|
| primitive | `--color-primitive-*` | semantic の素材。**直接使わない** |
| ブランド | `--color-brand-primary` | ブランドの主色。用途が決まっているときは text / icon / bg の semantic を優先する |
| 背景 | `--color-bg-default` / `-surface` / `-inverse` / `-accent` / `-accent-weak` / `-action-hover` | 基本の背景、面（開いた事例など）、暗い背景（Contact・Footer）、アクセントの塗り（CTA）、弱いアクセントの面、操作できる塗りボタンのホバー |
| 文字 | `--color-text-primary` / `-secondary` / `-muted` / `-accent` / `-on-accent` / `-inverse` / `-inverse-muted` | 見出し・本文、説明文、ラベル・番号、章ラベルなどの強調、アクセントの塗りの上の文字、暗い背景の文字と補助文字 |
| 線 | `--color-border-strong` / `-default` / `-subtle` / `-inverse` / `-focus` / `-focus-inverse` | セクション上端・リスト罫線、弱い罫線、さらに弱い罫線、暗い背景の上の線、フォーカスリング、Slate の背景の上のフォーカスリング |
| アクセント | `--color-accent-fill` / `-line` / `-icon` | Amber。下線マーカーやブランドマーク、線、アクティブ状態のアイコンやドット（4章のルールに従う） |
| アイコン | `--color-icon-default` | 通常のアイコン |
| バー | `--color-bar-track` / `-practice` / `-learning` | スキルバーの土台、Practice 区分、Learning 区分 |
| 書体 | `--font-family-jp` / `-latin` / `-mono` / `-serif` | 日本語（本文・ボタン）、欧文、等幅、見出しの明朝（`serif`） |
| 角丸（用途別） | `--radius-tag` / `--radius-control` / `--radius-avatar` | portfolio テーマでの使い分け。core の段階（`--radius-2` / `--radius-4` / `--radius-full`）を参照する |
| 文字ロール | `--typography-<ロール>-*` | 下の表 |

### 文字ロール（`typography.*`）

| ロール | 用途の目安 |
|---|---|
| `display-hero` | Hero の日本語ステートメント |
| `display-contact` | Contact の大きな欧文 |
| `display-numeral` | Hero の大きな数字 |
| `heading-chapter` | 章タイトル |
| `heading-subsection` | 章の中の小見出し |
| `heading-list` | リストの見出し |
| `heading-case` | 事例タイトル |
| `heading-faq` | FAQ の質問 |
| `lead-chapter` | 章のリード文 |
| `body-default` | 本文 |
| `body-small` | 小さい本文・説明 |
| `label-button` | ボタンの文字 |
| `nav-link` | ナビのリンク |
| `label-mono` | 等幅のラベル・番号 |
| `label-mono-strong` | 等幅のラベル（強調） |

## 6. 確定しているもの／まだ無いもの（利用範囲の線引き）

AI が未確定の要素をその場で補完して崩れるのを防ぐため、現在の整備範囲をカテゴリ別に明示する。

| カテゴリ | 確定しているもの | まだ無いもの（勝手に作らない） |
|---|---|---|
| トークン | `core`（余白・文字サイズ・ウェイト・行間・字間・角丸段階・影なし・線・モーション・サイズ）、`theme: portfolio`（色・書体・文字ロール・用途別角丸） | `portfolio` 以外のテーマ（`solalu`、データ可視化・汎用アプリ用テーマなど）、データ可視化用の複数系列カラー・状態色スケール |
| 部品（コンポーネント） | Figma「Ogino Design System」上のポートフォリオ基準部品のみ（Button、TextLink、Tag、ChapterLabel、ChapterHeading、NavItem、HeaderNav、StatCounter、SkillBar、WorkCard、FaqAccordion、Footer、CtaFooter） | **コード上の確定済み部品はすべて未実装**。データ操作・表示系の部品（タブ、検索・絞り込み入力、チェックボックス、ページネーション、折りたたみ詳細、ツールチップ、ローディング／空状態／エラー表示など） |
| レイアウトとブレークポイント | カンプ由来の参考画面幅・左右余白・最大幅トークン | 正式なブレークポイント定義、ダッシュボード・マルチカラム用のグリッド仕様、狭い画面（タブレット・スマホ）での列の畳み方・横スクロール・折り返しの共通ルール |
| グラフ・表・図のパネル | （なし） | 棒グラフ、円・ドーナツグラフ、折れ線グラフ、比較表、データテーブル、凡例、出典・注記ブロック、図版パネルの仕様全般 |

- 「まだ無いもの」が必要になった場合は、2章のルールどおり**実装前にデザインを起こしてオーナーの確認を取る**。

## 7. コンポーネント一覧（登録枠）

- **コード上の確定済みコンポーネントは、まだない。** コンポーネントはオーナーがこれから書く。
- Figma「Ogino Design System」の Components ページには、カンプ v3.1 をもとにした基準部品がある（Button、TextLink、Tag、ChapterLabel、ChapterHeading、NavItem、HeaderNav、StatCounter、SkillBar、WorkCard、FaqAccordion、Footer、CtaFooter など）。実装の参考にし、各部品の説明欄に書かれた HTML 要素と状態も確認する。
- 部品が仕上がったら、オーナーの確認を受けてから下の表に追記する。登録した部品は、似たものが必要なときに作り直さず再利用する。AI は登録済みの部品を勝手に変えない。

| コンポーネント名 | 状態 | 用途 | インポート元 | 注意点 |
|---|---|---|---|---|
| （未登録） | | | | |

- 状態の例: 作成中 / レビュー中 / 確定。
- 決めてある部品の仕様: FAQ のアイコンはカンプどおり chevron（閉＝下向き、開＝上向き）。NavItem の Active は Hover と同じ見た目で、現在のページの項目に `aria-current="page"` を付ける。

## 8. 実装・レビュー時の必須チェック

### 値と CSS

- [ ] 色・余白・文字・角丸・線・時間などは CSS 変数（`var(--…)`）を使い、生の値を書いていない
- [ ] primitive の色を直接使っていない
- [ ] 色の関数は空白区切りで書いている
- [ ] ネスト記法（`&:hover`、`&:focus-visible`）を使っている
- [ ] メディアクエリーはレンジ構文で書いている
- [ ] スクロール連動は `scroll()` / `view()` を使っている

### HTML と JS

- [ ] ネイティブ HTML を優先している（モーダルは `<dialog>` ＋ `command` / `commandfor`、閉じ方は `closedby`。FAQ などのアコーディオンは `<details>` / `<summary>` を第一候補に。グループは `<fieldset>` / `<legend>`）
- [ ] ARIA を付けすぎていない（ネイティブ要素で表せないときだけ使う。`<nav>` が1つなら `aria-label` は付けない）
- [ ] 新しい機能は、採用時に Baseline で対応状況を確認し、`DECISIONS.md` に残す
- [ ] JS は最小限で、主要ブラウザーが対応済みの機能にフォールバック分岐を書いていない
- [ ] スクリーンリーダーとキーボードだけで操作して確かめた

### ブランドとデザイン

- [ ] Amber の使い方（4章）と承認済みの例外3か所を守っている
- [ ] フォーカスリングの色・太さ・隙間（4章）を守っている
- [ ] 角丸は core の段階と、テーマの用途別トークン（`radius.tag` / `radius.control` / `radius.avatar`）だけを使い、影を足していない
- [ ] `docs/ai-review-criteria.md` のチェックリスト（デザイン、ライティング、CSS、HTML、JavaScript）をすべて確認した
- [ ] 「まだ無いもの」（6章）に該当する部品・レイアウト・グラフ・表を、オーナー確認なしで自作していない
- [ ] `portfolio` テーマ専用の装飾（方眼、「+」罫線、章番号の英語ラベル、明朝見出し）を他サイトへ持ち込んでいない
- [ ] 共有スキル `ai-slop` の仕上げチェックと日本語コピーの語彙点検を通した
- [ ] ルールで禁止した表現が、部品の選択肢（variant）やスタイルの候補に残ったままになっていない

### コマンド

- リポジトリでは `npm run check` を実行する（トークン生成、Stylelint、型検査、値の一致とルールの検査をまとめて行う）。
- Stylelint で機械検査できない項目（ネスト記法、`scroll()` / `view()`、HTML、デザイン）は、上のチェックリストで人がレビューする。
