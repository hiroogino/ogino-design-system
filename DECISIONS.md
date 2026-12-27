# DECISIONS — 個人デザインシステム 判断の記録

このファイルは「AIが行ったこと」と「人の判断」を分けて記録する。事例ページや Zenn の記事に使う。

---

## 2026-12-10 トークン草案の抽出（最初の成果物）

### 人の判断（決定済み）

2026-12-10、ユーザーの判断として次が決まった（PM の提案をユーザーが承認したものを含む）。

| # | 決定 | 区分 |
|---|---|---|
| H-1 | デザインシステムのコード分担: **土台（Style Dictionary の設定、Storybook の環境、生成スクリプト）は AI**、**コンポーネントはユーザー**が書く | ユーザーの判断 |
| H-2 | **SOLALU GALLERY もデザインシステムの対象にする**。独自の theme を当てる | ユーザーの判断 |
| H-3 | **Figma Variables は新しい Figma ファイルに作る**（ポートフォリオのカンプのファイルには作らない） | ユーザーの判断 |
| H-4 | **トークンは core と theme の2層にする**。core＝全アプリ共通（余白スケール、文字サイズの段階、行間、角丸、影の段階、モーション、ブレークポイント）。theme＝アプリごと（色の primitive と semantic、書体） | PM の提案をユーザーが承認 |

### AI が行ったこと

- Figma は読み取りだけ。Figma への書き込み・変更はしていない。
- Figma MCP で次を読んだ:
  - カンプ 102:462「v3.1 / Desktop / Top」を、Header / Hero / 01 Work / 02 AI / 03 Skills / 04 Career / 05 Writing / 06 FAQ / Contact のセクションごとに `get_metadata` と `get_design_context`（disableCodeConnect: true）で読んだ
  - `get_variable_defs` で既存の Figma Variables（色13個）を確認した
  - プロトタイプ ページ 112:789 の `get_interaction_context`（570件）を集計し、モーションの時間とイージングを拾った
  - 実装メモボード 121:789 の「動きのトークン」を読んだ
  - 比較用に、モバイルカンプ 102:948 と事例詳細 102:1346 も読んだ（今回のトークンには含めず、参考として記録）
- アイコン・ドットの色は、`get_design_context` が返す SVG を取得して確認した。
- 区切り線の有無、角丸の有無、重なったドットの見え方は、書き出し画像（comp_v3_1/desktop-top.png）のピクセルで確認した。
- 抽出した値を、H-4 の2層（core / theme portfolio）に分けて整理した。
- semantic の色名は、SOLALU 用の theme を後で足せるよう、ブランドに依存しない名前にした（H-2 を受けて）。
- 出力:
  - `tokens-draft.md`（core と theme の2層で整理）
  - `core/tokens.draft.json`（W3C DTCG 形式）
  - `themes/portfolio/tokens.draft.json`（W3C DTCG 形式、semantic は primitive を参照）
  - 作業用の中間ファイル: `_src/`（取得したデザイン情報の控え）

### AI が保留したこと（判断していない）

- 値の統合（近い行間、22px と 24px の見出し、余白の外れ値）はしていない。すべてそのまま記録した。
- トークン名はすべて「案」。確定していない。
- ブレークポイントの値は Figma に書かれていないため、作っていない（未定義）。
- 影・角丸は「なし / 0px」として記録した。段階（sm / md など）は作っていない。
- カンプ・プロトタイプ・メモに書かれていないモーションの案は作っていない。
- モバイルカンプと事例詳細の値は、トークンに含めていない（参考欄に記録）。

### 人の判断待ち

1. Slate の Figma 変数名（Figma では `accent`＝Slate、`accent-2`＝Amber）を、新しい Figma ファイルでどう付けるか
2. primitive の名前と番号（明るさ順の仮番号か、Figma 変数名そのままか）
3. ほぼ同じ行間の統合（本文系 1.6〜1.85、見出し系 1.2〜1.35）
4. 22px と 24px の見出しをまとめるか
5. 20px の行間差（FAQ 質問 1.5、記事タイトル 1.6）
6. 字間の単位（em か px か）
7. 余白の基準（4px か 8px か）と外れ値（6 / 10 / 14 / 18 / 22）の扱い
8. Hero の Spacer（56 / 72 / 96 / 112）を余白トークンにするか
9. ウェイトの置き場所（今回は core。別 theme の書体で違いが出たら theme へ移すか）
10. モバイルカンプの値を core の段階に足すか。ブレークポイントの値
11. モーションの時間（Nav ホバー: プロトタイプ約0.16s / 実装メモ 0.2s。カウントアップ 0.6〜0.8s）
12. 事例詳細の accent-weak #E8EBEE、Geist Mono Medium を portfolio theme に取り込むか
13. 05 Writing の上端に区切り線がない件（他のセクションにはある）。カンプ v3.1 は確定済みなので記録のみ

---

## 変更履歴

- 2026-12-10: 作成。トークン草案の抽出と、2層構成（core / theme）への整理。

## 2026-12-10 AI出力レビュー基準の採用
- 人の判断: ユーザーが池田泰延さんの資料（MTDDC Meetup TOKYO 2026）を共有し、チェックリストをDSの「AI出力レビュー基準」にすることを指示した（PM経由）。
- AIが行ったこと: 下書きのチェックリストを、DSの実装方針とチェックリストにまとめ直した（docs/ai-review-criteria.md）。方針にしたのは、トークンの段階値だけを使うこと、CSSの書き方、ネイティブHTMLを優先すること（<details> でFAQ、<dialog> でモーダル）、Baselineで対応状況を確認すること。Stylelintで検査できる項目はルール化する予定。
- AIが検証したこと: Amber #EDA318 のコントラストを計算した。白の上は約2.13:1（WCAG 1.4.11 の3:1未満）、Slate #364456 の上は約4.65:1（3:1以上）。PMの指摘と一致した。
- 人の判断: 「白い背景の上のAmberは装飾だけ、意味のあるアイコンはSlateの背景の上」という使い方のルールを足す。確定（2026-12-10、ユーザーが承認）。

## 2026-12-10 トークン方針の確定
- 人の判断: ユーザーが方針案1〜8を提案どおりに承認した。確定（2026-12-10）。
  1. 見た目が変わる統合はしない（22px/24pxの見出し、近い行間もカンプの値のまま残す）
  2. 余白は4px基準で、6/10/14/18/22も段階として残す
  3. Heroのスペーサー（56/72/96/112）も余白トークンにする
  4. 字間の単位はem。ウェイトはcoreに置く
  5. 生の値の名前は amber/slate/gray（明るさ順の番号）。accent.fill=Amber、brand.primary=Slate（今のFigmaの名前のねじれは新しいファイルで直す）
  6. Navのホバーは0.2sに統一する
  7. #E8EBEE と Geist Mono Medium を portfolio theme に入れる
  8. モバイルカンプの値をcoreに足す。ブレークポイントはVariablesには入れず、実装のときに決める

## 2026-12-10 Figma Variables作成
- 作成物: 新しい Figma Design ファイル「Ogino Design System」 https://www.figma.com/design/w9lHfjVDuxudNalrysP1ol （file_key `w9lHfjVDuxudNalrysP1ol`）。プランはアカウントにある1つだけ（チーム「hirooのチーム」、Pro）を使用。カンプのファイル `YIHARvsrxvLOVKP6eDidPh` には書き込んでいない（このファイルの作業中、そのファイルへの呼び出しはしていない）。
- 入力: `tokens-draft.md`、`core/tokens.draft.json`、`themes/portfolio/tokens.draft.json`、このファイルの「トークン方針の確定」（方針1〜8）。

### AI が行ったこと
- コレクションを3つ作った（変数は計138個）:
  - `primitive`（モード Default）: 色の primitive 12個（white、gray 8、slate 2、amber 1）。ピッカーに出ないよう scopes を空にし、公開対象外にした。
  - `core`（モード Default）: 101個。余白25、文字サイズ25、ウェイト5、行間21、字間9、角丸1、線の太さ2、モーションの時間4・イージング2・移動量1・不透明度1、サイズ5（canvas 2、gutter 2、container 1）。
  - `theme`（モード portfolio）: 25個。semantic の色21（primitive へのエイリアス）、書体の family 3、Geist Mono Medium 用の style 1。後から SOLALU などのモードを足せる構造。
- 方針1〜8の反映:
  1. 統合なし。値はカンプのまま。
  2. 余白は 6 / 10 / 14 / 18 / 22 も段階として残した。
  3. Hero スペーサー 56 / 72 / 96 / 112 も `space/*` に含めた。
  4. 字間は em を基準に JSON に持ち、Figma では %値（em×100）で持つ。ウェイトは core。
  5. primitive は amber / slate / gray（明るさ順の番号）。semantic は `color/accent/fill`→Amber、`color/brand/primary`→Slate など。旧カンプの `accent`＝Slate / `accent-2`＝Amber のねじれは解消した。
  6. Nav ホバーは 0.2s（`motion/duration/hover`）に統一。
  7. `#E8EBEE` を `slate/100` ＋ `color/bg/accent-weak` に、Geist Mono Medium を `font/style/mono-strong`（Medium）に入れた。
  8. モバイルカンプ 102:948 の値を core に足した（下記）。ブレークポイントは入れていない。
- モバイルカンプ（102:948）から足した値（カンプの保存済み読み取り結果 `_src/mobile.txt` から集計。今回は Figma のカンプを再読込していない）:
  - 余白: 2、3、80
  - 文字サイズ: 9、17、18、26、48、80
  - 行間: hero-mobile 1.25、vertical-note 1.28、display-tight-mobile 0.92、chapter-mobile 1.15、list-mobile 1.45、faq-mobile 1.55
  - 字間: tight-numeral-mobile -0.04em、tight-contact-mobile -0.05em、lead-en-mobile -0.005em
  - 色・角丸・線・影はデスクトップと同じ値のみで、新しい値なし
- AI が自動で決めた変数名: 上記モバイルの行間・字間の名前（`*-mobile` など）、`color/brand/primary`（JSON になかったので方針5に合わせて足した）、`font/style/mono-strong`、`size/gutter/*` を余白への参照（エイリアス）にしたこと。primitive の `white` は番号なしの名前にした。
- JSON も合わせて直した（方針優先）: モバイルの値、`slate.100`、`color.bg.accent-weak`、`color.brand.primary`、`typography.label-mono-strong` の追加。Amber の説明に使い方のルールを追加。`size.gutter` を余白への参照に変更。直す前のファイルは `_src/*.before-figma.json` に残してある。
- 各変数に用途と出典（カンプのノードID）を説明欄に書いた。Amber の変数（primitive `amber/500`、`color/bg/accent`、`color/accent/fill`、`color/accent/line`、`color/accent/icon`）の説明には「文字には使わない。白い背景の上では装飾だけ、意味のあるアイコンはSlateの背景の上で使う」を入れた。Amber の semantic 色に TEXT_FILL スコープは付けていない（検証済み）。
- WEB のコード構文を全変数に設定した（例 `var(--space-16)`、`var(--color-bg-default)`、primitive は `var(--color-primitive-gray-50)`）。名前は JSON のパスを kebab-case にしたもので、Style Dictionary の出力と揃える想定。
- 確認: 全変数を読み直し、数（138）、エイリアスの解決（unresolved 0）、説明欄の空なし、コード構文の空なし、ALL_SCOPES なしを確認した。
- 見本ページ「Foundations」を1ページ作った（色、文字サイズの段階、余白の段階。色・余白は変数にバインド）。スクリーンショットは `_src/figma_specimen_*.png`。

### Figma の制約による変換・省略
- 行間・字間: Figma の変数はバインドすると px 扱いになる（テスト済み）。em や無単位の値を持てないため、%の数値で保持した（行間 1.4→140、字間 0.06em→6）。変換規則は各変数の説明欄に書いた。誤って px で適用されないよう scopes は空にした。
- 時間: 秒の number（0.2 など）。説明欄に「秒（s）」と書いた。Figma には TIMING / EASING の型もあり、作成できることを確認したが、方針どおり number / string にした。
- イージング: CSS の文字列（`cubic-bezier(0, 0, 0.58, 1)`）の string 変数。
- 不透明度 0.7: Figma の不透明度の変数は%なので 70 にした（OPACITY スコープ）。
- 省略: `font/lineHeight/auto`（normal、Figma の Auto 行間）、影（`shadow/none`）、ブレークポイント。変数にできる値がないため。
- 文字ロール（typography）はテキストスタイルにしていない（今回の範囲外）。JSON にだけある。

### 人の判断待ち
1. モーション変数を Figma ネイティブの TIMING / EASING 型にするか（今は number / string）。Style Dictionary への書き出しと相性を見てから決める。
2. 行間・字間の%保持でよいか。Figma に直接バインドしたい場合は px 換算が必要になる（フォントサイズごとに値が変わるため、変数にはしにくい）。
3. モバイルの行間・字間の変数名（`*-mobile`）が適切か。
4. Amber の `color/accent/icon` に付けた SHAPE_FILL / STROKE_COLOR のスコープでよいか。
5. 文字ロールを Figma のテキストスタイルにするか（次の段階）。
6. ファイルの置き場所（今は Drafts）。プロジェクトへの移動、共有の設定。
7. トークン JSON のファイル名から `.draft` を外す時期（Style Dictionary の設定を作るとき）。

## 2026-12-10 トークン生成の土台

新しいリポジトリ `hiroogino/design-system`（公開予定）の中身として、トークンを生成して検査する仕組みをローカルで作った。作業フォルダーは `/workspace/design-system-repo/`（git init とコミットまで。push はしていない）。コンポーネントは作っていない（ユーザーが書く）。

### 人の判断（これまでに決定済み）
- 土台（Style Dictionary の設定、生成スクリプト）は AI が書く（H-1）。
- core と theme の2層。別の theme は JSON を足すだけで増やせる構造にする（H-4、PM の補足）。
- 方針案1〜8とアンバーの使い方ルール（確定 2026-12-10）。トークンの値はこれに沿ってそのまま使う。

### AI が行ったこと
- `.draft` を外して移した: `tokens/core.json`、`tokens/themes/portfolio.json`。値は変えていない。生成した CSS の204個の値を元の JSON と照合して一致を確認した（`npm test`）。
- Style Dictionary v5.8.0 の生成スクリプトを書いた（`scripts/build-tokens.mjs`）。
  - 出力: `build/css/core.css`、`build/css/theme-portfolio.css`、`build/ts/tokens.ts`。
  - theme は、core を `include` として読み込んで参照を解決する。theme が core を参照しても、CSS には値ではなく `var(--font-size-84)` のような参照が残る。
  - テーマを足すときは `tokens/themes/` に JSON を置くだけ（仮のテーマを置いて生成されることを確認したあと、削除した）。
- Stylelint 18.2.0 の設定を書いた（`stylelint.config.mjs`）。`docs/ai-review-criteria.md` の CSS の項目のうち、機械で検査できるものをルールにした。ルールが実際に違反を検出するかを、わざと違反した見本（`test/stylelint/bad.css`）で確かめる検査も付けた。
- README.md（日本語）、LICENSE（MIT）、`.gitignore`、`.gitattributes`（改行を LF にそろえる。Windows と Mac で生成物の差が出ないように）を作った。
- `docs/ai-review-criteria.md` と `DECISIONS.md` をリポジトリにコピーした。リポジトリ側の `ai-review-criteria.md` だけ、「原本: refs/…」の2行を「原本は著作権の都合で含めない」に変えた（原本の PDF は公開リポジトリに入れないため）。
- 使ったバージョン: Node.js 24.22.1、npm 11.21.1、style-dictionary 5.8.0、stylelint 18.2.0、stylelint-config-standard 41.1.0、stylelint-declaration-strict-value 1.13.0、typescript 7.0.2。

### AI が自動で決めたこと（変えたいときは言ってほしい）
1. **`build/` をコミットする。** 静的 HTML のサイトは、CSS のファイルをコピーするか `<link>` で読み込むだけで使いたい。`npm install` や生成をしなくてよい形にするため。Next.js のアプリも、GitHub から入れるだけで CSS が使える想定（組み込みは未検証。下の7）。デメリットは、トークンを直したときに `build/` も一緒にコミットしないと食い違うこと。`npm run build:tokens` で毎回同じ結果になるように、生成物には日時を入れていない。ボックスでは、名前が `build` のフォルダーがリセットで消えることがある。ソースは `tokens/` と `scripts/` にあり、`build/` は再生成できる（コミット済みなので `git checkout -- build` でも戻せる）。
2. **typography（複合トークン）は自前の前処理で個別の変数に分けた。** Style Dictionary 標準の展開（expand）は、fontFamily の参照を値に展開してしまい、`--typography-*-font-family` が `var(--font-family-jp)` にならなかった。参照が残るようにして、テーマが書体を差し替えたときに文字ロールも追従するようにした。
3. **px は rem に変換しない。** カンプの値のまま出す（Style Dictionary の css 用の標準の組み合わせは rem に変換するため、使っていない）。
4. **色は大文字の hex（`#EDA318`）のまま出す。** 標準の変換は小文字にするため、自前の変換にした。
5. **theme の CSS のセレクターは `:where(:root), [data-theme="<名前>"]`。** どちらにも効く。`:where(:root)` は詳細度が 0 なので、複数テーマを使うページでは `[data-theme]` の方が必ず勝つ。
6. **`shadow.none` と `line-height.auto` は、JSON の型が `other` のまま CSS では `none` / `normal` になる。**
7. **TypeScript は `coreValues` / `coreVars` / `themeValues` / `themeVars` を出す。** `*Values` は生の値、`*Vars` は `var(--…)`。スタイルには生の値ではなく `*Vars` を使う想定（レビュー基準の「生の値を書かない」に合わせた）。
8. **npm を使う（pnpm は使わない）。** Node.js に付いていて、Mac・Windows のどちらでも追加のインストールが要らないため。`package-lock.json` をコミットした。
9. **Stylelint の厳しさ。** 余白、文字、角丸、線、モーションのプロパティと、色のプロパティに、生の値を書くと違反になる。0 とキーワード（`auto`、`none` など）は許可。`calc()` / `clamp()` / `min()` / `max()` は `var(--…)` を含むときだけ許可。`rgb(from var(--…) r g b / 50%)`（相対色）と `color-mix()` は許可。`transition` / `animation` の省略形に直接書いた時間（`0.31s`）は禁止。限界: `calc()` の中の生の数値は検出できない。ブレークポイントは変数にできないので、`@media (width >= 768px)` の数値は書ける。ネスト記法と `scroll()` / `view()` は機械で検査できないので、人のレビューに残した。
10. **LICENSE は MIT を提案として置いた。** 著作権者の表記は GitHub のハンドル `hiroogino`（実名は使っていない）。
11. **コミットの作者は `hiroogino` と GitHub の noreply メール。** 実名は使っていない。

### 人の判断待ち
1. リポジトリ `hiroogino/design-system` の作成（ユーザーが手で行う）と、公開するかどうかの最終確認。
2. ライセンスを MIT にしてよいか。
3. `build/` をコミットする方針でよいか（上の1）。
4. 書体のフォールバック（`'IBM Plex Sans JP'` の次に `sans-serif` を足すかなど）。「値は変えない」を守って、JSON の値のままにしている。Web フォントを読み込むまでの見え方に関わるので、アプリへ適用するときに決める。
5. ブレークポイントの値（未定義のまま）。
6. jsDelivr（CDN）で静的 HTML のサイトに配るか、ファイルをコピーする運用にするか。タグ（`v0.1.0` など）を打つ時期。
7. Next.js のアプリへの組み込み手順（`transpilePackages` など）は、実際のアプリで未検証。最初に適用するアプリで確かめて README を直す。
8. `npm audit` の指摘（moderate 4件。style-dictionary が使う glob / minimatch の古い版）。生成時にだけ動く開発用ツールで、入力は自分の JSON だけなので、影響は小さいと見ている。style-dictionary の次の版で直るか確認する。
9. 以前の「人の判断待ち 7」（`.draft` を外す時期）は、今回外した。

## 2026-12-10 Figmaコンポーネント

対象: Figma「Ogino Design System」（w9lHfjVDuxudNalrysP1ol）の新ページ「Components」（7:41）。カンプ v3.1（YIHARvsrxvLOVKP6eDidPh）は読み取りのみで、書き込んでいない。作業ファイルと台帳: `_src/components/`（state.json、diff.md、スクリーンショット）。

### AI が行ったこと
- 文字スタイル38個を作った（display / heading / body / lead / caption / label）。サイズと書体は変数に結んだ。行間と字間は変数が % でスコープ無しのため、値を直接入れ、対応する変数名を説明欄に書いた。
- Lucide アイコン19個（lucide-static 1.83.0）をコンポーネントにした（Icons 7:42）。
- コンポーネント: Button 8:2（Default / Hover / Focus-visible）、TextLink 8:27、Tag 8:37、ChapterLabel 8:45、ChapterHeading 8:58、NavItem 10:21（Default / Hover / Active）、HeaderNav 10:55、StatCounter 10:135、SkillBar 10:148、WorkCard 11:109（Default / Open）と CAR Column 11:105、FaqAccordion 11:168（Closed / Open）、Footer 12:137、CtaFooter 12:147。確認用の組み立て: Preview 12:185。
- 色・余白・角丸・線幅はすべて変数に結んだ（監査で未結合なし）。角丸0、影なし。各コンポーネントの説明欄に目的と使う HTML 要素を書いた。
- 個人名は「サイト名」のダミーに置き換えた。

### AI が自動で決めたこと（変えたいときは言ってほしい）
1. 意味の色が無い箇所はプリミティブに結んだ: Button Hover の塗り gray/900、SkillBar の track gray/200・Practice gray/800・Learning gray/300。
2. バリアント間で文字が同期する問題を避けるため、Tag / TextLink / ChapterLabel / StatCounter / SkillBar / WorkCard にはテキストプロパティを付けず、直接上書きで編集する形にした。
3. 線は INSIDE（カンプと最大約1px差）。

### 人の判断待ち
1. Button Hover（v3.1 に無いため v2/CTA hover 49:465 を借用）でよいか。
2. Focus-visible の提案（外側2px リング、color/border/strong）と、新しく足した変数 `border/width/focus = 2`（VariableID:7:2）を採用するか。tokens 側にはまだ入れていない。
3. NavItem Active の見た目（今は Hover と同じ仮置き。下線はラベル幅、カンプ hover は固定 48px）。
4. カンプがアンバーのルールとぶつかる箇所（カンプのまま）: FAQ Open の chevron-up（白地に Amber）、WorkCard Open の arrow-right（#F5F5F3 地に Amber）、Nav hover の下線（白地に Amber、装飾）。
5. FAQ のアイコン: カンプは chevron、実装メモ 121:789 とプロトタイプは plus の45°回転。どちらにするか。
6. 意味の色（例: 中立のバー・塗りの hover 用）を theme に足すか（上の1）。

### カンプとの見比べ（全コンポーネント、2026-12-10 続き）
- やり方: カンプ v3.1 の該当ノードを等倍で撮り、DS のコンポーネントと重ねてピクセル差分を取り、拡大して目でも確認した（サイズ、余白、文字、色、線、アイコン）。カンプは読み取りのみ。詳細は `_src/components/diff.md`、画像は `_src/components/compare/`。
- **AI が直したこと（カンプの値の写し間違い）**
  1. CtaFooter の CTA ボタンの左の mail アイコン: Slate（color/icon/default）→ Ink（color/text/on-accent）。カンプ 102:930 は Ink。
  2. TextLink Underline の chevron-down: Slate（color/icon/default）→ Ink（color/text/primary）。カンプ 102:573 は Ink。
- **確認済み・一致**: Button Default、TextLink External-Inverse、Tag（Tag / Tier / Badge）、ChapterHeading、ChapterLabel（Default / Inverse）、NavItem Default、StatCounter、SkillBar、WorkCard（Default / Open）と中の CAR Column、FaqAccordion（Open、Closed の形）、Footer、HeaderNav（次のずれを除く）。
- **残っている違い（直していない）**
  - ブランド名と © 行はダミー「サイト名」（個人情報を載せないため）。ヘッダーではダミーの幅が狭いので、ナビ全体が左に 2px ずれる。
  - FaqAccordion Closed の文言は Q/01 のもの。カンプの閉じた項目 Q2 とは文言が違う（形は一致）。
  - CAR Column 単体は幅 400px（カンプの列 410.67px）。WorkCard の中では FILL で 410.67px になり一致。
- 判断待ちの6点は触っていない。

## 2026-12-10 Figmaコンポーネントの判断待ち6点の確定

誰が決めたか: ユーザー本人（PM 経由で承認が届いた）。AI が案を出し、人が承認した。AI が勝手に決めたものはない。

### 人が決めたこと（すべて AI の案を承認）
1. **Button Hover**: カンプ v2/CTA の hover（塗り gray/900）をそのまま採用。
2. **Focus-visible**: 外側 2px のリング。`border/width/focus = 2px` を確定。リングの色は Slate（#364456）で、theme の意味の色 `color/border/focus`（→ slate/700）に結ぶ。
3. **NavItem Active**: Hover と同じ見た目。現在のページの項目には `aria-current="page"` を付ける（説明欄に記載）。
4. **アンバーのルールの例外（承認済みの装飾）**: カンプのまま使う3か所は、FAQ Open の chevron-up、WorkCard Open の arrow-right、Nav の hover/active の下線。コンポーネントの説明欄、この DECISIONS.md、`docs/ai-review-criteria.md` に記録した。例外はこの3か所だけで、広げない。
5. **FAQ のアイコン**: カンプどおり chevron（閉＝chevron-down、開＝chevron-up）。DS のコンポーネントは変更なし。カンプ側の実装メモとプロトタイプを chevron に合わせて直すことを、ユーザーが明示的に許可した（範囲はこの2か所だけ）。
6. **中立の意味の色を4つ足す**: ボタン hover の塗り、スキルバーのトラック・Practice・Learning のバー。プリミティブへの直結をやめる。

### AI が行ったこと
- **Figma（Ogino Design System）**
  - theme に変数5つを追加: `color/border/focus` → slate/700（VariableID:22:2、STROKE_COLOR）、`color/bg/action-hover` → gray/900（22:3）、`color/bar/track` → gray/200（22:4）、`color/bar/practice` → gray/800（22:5）、`color/bar/learning` → gray/300（22:6）。スコープは用途に合わせて限定し、WEB のコード構文（`var(--color-…)`）を付けた。
  - `border/width/focus`（7:2）の説明を「確定」に更新。
  - 結び直し: Button Hover 8:11 の塗り → `color/bg/action-hover`。Button Focus-visible 8:19 の外側リング → `color/border/focus`（太さは `border/width/focus`、位置は OUTSIDE のまま）。SkillBar の Bar Track（10:155 / 10:165 / 10:174）→ `color/bar/track`、Practice のバー 10:166 → `color/bar/practice`、Learning のバー 10:175 → `color/bar/learning`。Components ページに、プリミティブの色へ結んだままの箇所は残っていない。
  - 説明欄を更新: Button 8:2（Hover と Focus-visible の確定、outline の書き方）、NavItem 10:21（Active ＝ Hover、`aria-current="page"`、下線の例外）、SkillBar 10:148、WorkCard 11:109・FaqAccordion 11:168（承認済みの例外、FAQ のアイコンの確定）。
- **カンプのファイル（許可された範囲だけ）**: 実装メモ 121:789 の 121:795 の文「展開時は 45deg 回転して × になります」→「展開時は chevron-down から chevron-up に切り替わります」。プロトタイプ 113:789 の FAQ アイコン `proto/Plus`（115:880）を `proto/Chevron` に改名し、4つの状態（Default 115:868、Hover 115:872、Open 115:876、OpenHover 117:1276）の中身を plus から、デスクトップ 102:462 の FAQ と同じ chevron-down（閉、Slate）／chevron-up（開、Amber）のインスタンスに差し替えた（サイズ 20×20、線の色と太さもデスクトップと同じ）。状態の切り替えのインタラクション（Smart Animate 0.2s）は残してある。デスクトップ 102:462 とモバイル 102:948 は触っていない（子の数が変わっていないことを確認）。
- **トークン**（`tokens/` と `/workspace/design-system` の下書きの両方）: `border.width.focus` = 2px、`color.border.focus` → `{color.primitive.slate.700}`、`color.bg.action-hover` → gray.900、`color.bar.track` → gray.200、`color.bar.practice` → gray.800、`color.bar.learning` → gray.300。`npm run check`（build:tokens、lint:css、typecheck、test）が通った（210個の値が JSON と一致）。`build/` も一緒にコミットした。
- ドキュメント: `docs/ai-review-criteria.md`（2つのコピー）にアンバーの例外を追記。`/workspace/handoff/portfolio.md`（30行目、「+アイコンが回転」）と `/workspace/design-system/tokens-draft.md`（175行目の「45deg 回転」、184行目の表の `proto/Plus`）を chevron に直した。`DECISIONS.md` の過去の記録（判断待ちの項目）は履歴なので残している。

### AI が自動で決めたこと（変えたいときは言ってほしい）
1. 新しい4色の名前: `color/bg/action-hover`、`color/bar/track`、`color/bar/practice`、`color/bar/learning`。ブランド名を含めず、既存の `color/<グループ>/<役割>` の形に合わせた。`practice` / `learning` はスキルバーの区分の名前。
2. Focus-visible のリングは、カンプの図形と同じく外側（OUTSIDE、outline-offset 0 に相当）。

### 新しく気づいたこと（人の判断待ち）
1. ~~**Slate の背景の上のフォーカスリングが見えない。**~~ → **決定済み（下の「Slate の背景のフォーカスリングの確定」）**。 `color/border/focus` は Slate #364456 で、Slate の背景（`color/bg/inverse`）と同じ色になる。CtaFooter の Button、TextLink External-Inverse、Footer のリンクが該当する。決定どおり Slate のまま実装しているが、Slate の背景の上だけ別の色（例: gray/100 の `color/border/focus-inverse`）にするか、決めてほしい。
2. プロトタイプの chevron の切り替わり（Smart Animate）は、静止画で形と色を確認しただけで、再生した見え方は未確認。

## 2026-12-10 Slate の背景のフォーカスリングの確定

誰が決めたか: ユーザー本人（PM 経由）。AI が案Aを出し、人が承認した。

### 人が決めたこと
- **Slate の背景の上では、フォーカスリングを Amber にする（案A）。** Amber は Slate の上で約4.65:1で、3:1を満たす。Slate の上の線なので、Amber のルール（Slate の背景の上の Amber は可）にも合う。
- **それ以外の背景では、リングは Slate のまま**（`color/border/focus`）。

### AI が行ったこと
- **Figma（Ogino Design System）**
  - theme に `color/border/focus-inverse` → amber/500（VariableID:24:454、スコープ STROKE_COLOR、WEB 構文 `var(--color-border-focus-inverse)`）を追加。
  - Button 8:2 に `State=Focus-visible-Inverse`（24:455）を追加。外側 2px のリング、太さ `border/width/focus`（7:2）、色 `color/border/focus-inverse`。
  - TextLink 8:27 に `Type=External-Inverse-Focus-visible`（24:459）を追加。同じリング。
  - Footer 12:137 をコンポーネントセット（24:477）にし、`State=Default`（12:137）と `State=Focus-visible`（24:466）にした。Focus-visible では、最初のリンク「01 事例」（複製側）をフレーム 24:476 で包み、同じリングを付けた。包んだことで大きさは変わっていない（フッター 1312×36 のまま）。リングが親の Footer Nav（24:468）の切り抜きで消えていたので、この Focus-visible の側だけ切り抜きを外した（Default 側は変えていない）。
  - 確認用のフレーム「Focus on Slate (review)」（25:458、Slate の背景）に、3つの状態のインスタンス（25:459、25:465、25:470）を置いた。
  - 説明欄を更新: Button 8:2、TextLink 8:27、Footer セット 24:477、Footer Focus-visible 24:466、Button 24:455、TextLink 24:459。
- **トークン**: `color.border.focus-inverse` → `{color.primitive.amber.500}` を、リポジトリの `tokens/themes/portfolio.json` と `/workspace/design-system/themes/portfolio/tokens.draft.json` に追加。`npm run check` が通った（211個の値が JSON と一致）。

### AI が自動で決めたこと（変えたいときは言ってほしい）
1. バリアント名は `State=Focus-visible-Inverse`（Button）、`Type=External-Inverse-Focus-visible`（TextLink）にした。TextLink は既存の軸が `Type` だけなので、軸を増やさずに値を足した。
2. Footer はバリアントが無かったので、コンポーネントセットにした。既存のインスタンス（CtaFooter の中の Footer など）は `State=Default` のまま。
3. フッターでは、フォーカスの例として最初のリンク「01 事例」だけにリングを付けた。

### 新しく気づいたこと（人の判断待ち）
1. ~~**Button の Amber リングが、ボタンの塗り（Amber）と同化して見えない。**~~ → **解決済み（下の「フォーカスリングの隙間の確定」）**。 リングは外側に密着している（outline-offset: 0）ため、Amber のボタンの周りに Amber の線が付いても区別できない。確認用フレーム 25:458 の画像で確認した。TextLink External-Inverse とフッターのリンクは、塗りが無いので問題なく見える。案: リングとボタンの間に Slate の隙間を入れる（`outline-offset: 2px` など）。隙間を入れるかどうか、入れるなら何 px かを決めてほしい。

## 2026-12-10 フォーカスリングの隙間の確定

誰が決めたか: リーダー（AI）の判断。取り消し可。人の承認はまだ。

### 決めたこと
- **すべてのフォーカスリングで、リングと要素の間に 2px の隙間を入れる**（CSS の `outline-offset: 2px` と同じ）。Slate の背景の上の Amber のボタンでも、Amber のリングとの間に Slate の隙間ができるので、リングが見える。
- リングの太さは 2px（`border/width/focus`）のまま。色は前回の決定どおり（通常の背景は Slate、Slate の背景は Amber）。

### AI が行ったこと
- **トークン**: core に `border.offset.focus` = 2px を追加（リポジトリの `tokens/core.json` と `/workspace/design-system/core/tokens.draft.json`）。既存の `border.width.*` と同じ `border/<種類>/<役割>` の形にした。
- **Figma（Ogino Design System）**
  - core に変数 `border/offset/focus` = 2（VariableID:26:8、WEB 構文 `var(--border-offset-focus)`）を追加。
  - フォーカスの4か所で、要素自身の線（外側 2px）をやめ、要素より上下左右 4px 大きい長方形「Focus Ring」を絶対配置し、その内側 2px の線をリングにした。長方形の内側の線は、外側から 2px の幅なので、要素との間に 2px の隙間ができる。
    - Button `State=Focus-visible` 8:19 → リング 26:9（色 `color/border/focus`）
    - Button `State=Focus-visible-Inverse` 24:455 → リング 26:10（色 `color/border/focus-inverse`）
    - TextLink `Type=External-Inverse-Focus-visible` 24:459 → リング 26:11
    - Footer `State=Focus-visible` 24:466 のリンクの包み 24:476 → リング 26:12
  - リングの太さは `border/width/focus`、色は各リングの変数に結んだ。隙間の 4px（2＋2）は数値で置いていて、`border/offset/focus` には結んでいない（Figma の位置と大きさは、この変数に結べないため）。
  - 説明欄を更新: Button 8:2、TextLink 8:27、Footer セット 24:477、Footer Focus-visible 24:466、Button 24:455、TextLink 24:459。
  - ついでに直したこと: コンポーネントの説明欄で、`<button>` などの HTML タグが `&amp;lt;button&amp;gt;` のように二重・三重にエスケープされていた。Components ページの説明欄（8:2、8:27、10:21、10:148、11:109、11:168、24:477、24:466）を、正しい表記に戻した。
- 確認: Slate の背景の確認用フレーム 25:458 で、Amber のボタンの周りの Amber リングが、Slate の隙間をはさんではっきり見えることを確認した。TextLink と Footer のリンクも見える。

### 人の判断待ち
1. この隙間 2px（リーダー判断）でよいか。

## 2026-12-10 Storybook の土台

リポジトリ `hiroogino/ogino-design-system`（公開）に、Storybook の土台を足した。コンポーネントとそのストーリーは作っていない（ユーザーが書く）。

### 人の判断（これまでに決定済み）
- 土台（Storybook の設定、ビルドのスクリプト）は AI が書き、コンポーネントは人が書く（Q1 = A）。
- 公開先は GitHub Pages。リポジトリは公開（ユーザー）。
- AI 出力レビュー基準を Docs ページとして載せる（2026-12-10 の「AI出力レビュー基準の採用」）。
- アンバーの使い方（文字に使わない。白の上は装飾だけ、Slate の上は意味のあるものにも使える）、フォーカスリング（通常の背景は Slate、Slate の背景は Amber。太さ 2px、隙間 2px）は、上の記録の決定どおり。

### AI が行ったこと
- Storybook 11.0.3（`@storybook/react-vite`、`@storybook/addon-docs`）、Vite 8.4.2、React 19.3.1 を追加した。TypeScript は 7.0.2 のまま。
- `.storybook/`: `main.ts`、`preview.ts`（core → theme の順で CSS を読み込み、ツールバーのテーマ切り替えで `<html data-theme>` を書き換える）、`preview-head.html`（書体）、`docs.css`（Docs 用の見た目。Stylelint の対象で、トークンだけを使い、アンバーを文字に使っていない）。
- Docs ページ（MDX、日本語）5つ: はじめに、Colors、Typography、Spacing・Radius・Motion、AI 出力レビュー基準。
- トークンの表と見本は `build/ts/tokens.ts` から作る部品（`stories/_blocks/`）で、値を手で書き写していない。コントラスト比もトークンの色から計算する。
- AI 出力レビュー基準のページは `docs/ai-review-criteria.md` を読み込んで表示するだけ（原本の PDF や、その本文は入れていない）。
- GitHub Actions（`.github/workflows/storybook.yml`）: `main` への push で `npm ci` → `npm run check` → `npm run build-storybook` → `actions/upload-pages-artifact` → `actions/deploy-pages`。
- npm スクリプト `storybook`、`build-storybook` を追加し、`typecheck` を `tsconfig.json` を使う形（`tsc -p tsconfig.json`）に変えて、tokens.ts に加えて Storybook の設定と Docs 部品の型も検査するようにした（TypeScript 7 は、ファイルを引数で渡すときに tsconfig.json があるとエラーになるため）。`storybook-static/` を `.gitignore` と Stylelint の対象外に入れた。

### AI が自動で決めたこと（変えたいときは言ってほしい）
1. **書体は Google Fonts から読み込む**（`.storybook/preview-head.html`）。トークンの書体の名前（`IBM Plex Sans JP`、`Geist`、`Geist Mono`）とそのまま一致するため。fontsource は、Geist の名前が `Geist Sans` で食い違い、日本語の書体は1ウェイトで250個ほどのファイルに分かれて重いので使わなかった。ウェイトはトークンの文字ロールが使うものだけ（IBM Plex Sans JP: 400・500・700、Geist: 200・400・500、Geist Mono: 400・500）。デメリットは、公開された Docs の閲覧時に Google のサーバーへ接続すること。気になるなら、自前でホストする方式に変える。
2. **GitHub Pages の `base` は設定しない。** Storybook の出力は相対パスなので、`/ogino-design-system/` の下に置いても動く（サブパスに置いて表示を確認した）。
3. **型の検査を `tsconfig.json` にまとめた。** Docs 部品の型の誤りも `npm run check` で見つかる。
4. **コントラスト比の表を Colors に載せた。** アンバーの規則（白の上は 3:1 に届かない、Slate の上は届く）を数字で示すため。計算は WCAG 2.x の式。
5. **ツールバーのテーマ切り替えは、テーマが `portfolio` だけでも入れた。** テーマを足したとき、`preview.ts` に CSS を1行足せば並ぶ。
6. **ストーリーは1つも作っていない。** Docs ページだけ。コンポーネントのストーリーは、人がコンポーネントを書くときに足す（`stories/**/*.stories.tsx` が自動で拾われる）。
7. **GitHub Actions の `actions/*` は、メジャーバージョン（`@v4`、`@v3`）で指定した。** 固定のコミット SHA にはしていない。

### 人の判断待ち
1. GitHub の Settings → Pages → Source を「GitHub Actions」にする（ユーザーが手で行う。README に手順を書いた）。
2. 書体を Google Fonts から読み込む方式でよいか（上の1）。
3. `npm audit` の指摘は変わらず moderate 4件（style-dictionary 経由の glob / minimatch）。Storybook の追加で増えていない。

## 2026-12-10 Storybook の型読み取り（TypeScript 7 の警告）

### 起きたこと
- Storybook 11 のビルドで「TypeScript 7.0.2 には、Controls と Docs の args 表のために Storybook が使う compiler API が無い」という警告が出ていた。試しに型付きの props（ユニオン型を含む）を持つ仮のコンポーネントとストーリーを作ってビルドすると、args 表と Controls には `args` に書いた `children` しか出なかった。

### 比べた案
1. `react-docgen`（型チェッカーを使わない解析）を足して、ビルダー側の docgen に切り替える。args 表は出るようになったが、TypeScript 7 の警告は残り、さらに「ビルダー側の docgen は非推奨で Storybook 12 で削除される」という警告が出た（`features.docgenServer: false` を明示したとき）。
2. Storybook の案内どおり、TypeScript 7 と TypeScript 6 を並べて入れる（`@typescript/native` = `npm:typescript@^7.0.2`、`typescript` = `npm:@typescript/typescript6@^6.0.2`）。Storybook の設定（`.storybook/main.ts`）は変えない。
3. `typescript` は 7 のまま、`@typescript/typescript6` を足して `typescript.docgenSpecifier` で指定する。警告は消え、args 表も出たが、`node_modules/.bin/tsc` が TypeScript 6 に置き換わり、`npm run typecheck` が TypeScript 6 で動くようになった。

### AI が決めたこと（取り消し可）
- **案2を採用した。** 警告が出ず、既定のサーバー側 docgen（Storybook 12 以降も残る）が動き、`tsc` は TypeScript 7 のまま（`node_modules/.bin/tsc` → `@typescript/native`）。案1は警告が残り、案3は型検査が TypeScript 6 になるため外した。
- 確認: 仮のコンポーネント（`variant: "primary" | "secondary" | "ghost"`、`size`、`disabled`、JSDoc 付き）で、Docs の args 表に props・型・既定値・説明が出ること、Controls のラジオで `variant` を変えると表示が変わることをヘッドレスブラウザーで確認した。仮のファイルは削除し、コミットしていない。
- `package-lock.json` は、依存を変えたので変わった（追加されたのは TypeScript 6 の互換パッケージとその依存だけ）。
- 注意: エディターの言語サービスは、既定では `typescript` という名前のパッケージ（TypeScript 6）を使う。

### 人の判断待ち
1. TypeScript 7.1 が正式版になったら、`typescript` を 7.1 に戻して、TypeScript 6 の互換パッケージを外せるか確認する（Storybook は 7.1 以降の API に対応していると案内している）。

## 2026-12-17 角丸の段階と見出しの明朝体（H-4 の具体化）

### 人が決めたこと
- 2026-12-17、オーナーがポートフォリオの見た目の方向を「C+A 明朝・SP-3」（C案「読みもの」をベースに、A案「設計図」の罫線と方眼を取り入れ、見出しを明朝体にした案。スマホの方眼はファーストビューだけ）に決め、その後「この案でトークン更新とカンプ改訂を進める」と承認した。
- 角丸: タグは 2px、ボタンなどの操作部品は 4px、円形のプロフィール写真は full。
- 見出しの書体: portfolio テーマで Noto Serif JP を使う。本文の IBM Plex Sans JP と等幅の Geist Mono はそのまま。

### AI が行ったこと
- **H-4（core と theme の2層）の具体化**: 角丸の段階は core に置き、どの部品にどの段階を使うかは theme 側で決める形にした。別テーマ（例: SOLALU）は core の段階から自分で選べる。
- `tokens/core.json` の `radius` に、`none`（0px）を残したまま `2`（2px）、`4`（4px）、`full`（9999px）を足した。core には部品ごとの使い分けを書いていない。
- `tokens/themes/portfolio.json`:
  - `font.family.serif`（`Noto Serif JP`、フォールバック `serif`）を足し、見出しの文字ロール `display-hero`、`heading-chapter`、`heading-subsection`、`heading-list`、`heading-case`、`heading-faq` の書体をこれに変えた。欧文の大きな表示 `display-contact`、`display-numeral` は Geist のまま。
  - 用途別の角丸 `radius.tag`（`radius.2`）、`radius.control`（`radius.4`）、`radius.avatar`（`radius.full`）を足した。core の `radius.none` と同じパスになる `radius.none` は theme に置けない（参照が循環する）ため、角丸を付けない部品は core の `radius.none` を使う。
- `DESIGN.md`（角丸・影、書体・文字、トークンの表、チェックリスト、デザインの基準）、`docs/ai-review-criteria.md`、Storybook（`stories/spacing-radius-motion.mdx`、`stories/typography.mdx`、`.storybook/preview-head.html` に Noto Serif JP の読み込みを追加）を更新した。
- Figma「Ogino Design System」の変数を合わせた。
- コンポーネントのコードは書いていない（オーナーが書く）。ポートフォリオのカンプには触れていない。

### AI が自動で決めたこと（変えたいときは言ってほしい）
1. core の角丸の名前は、余白と同じく値の数字（`radius.2`、`radius.4`）にした。
2. theme の用途別の名前は `tag`、`control`、`avatar` にした。
3. 見出しの文字ロールのウェイト・サイズ・行間・字間は変えていない。明朝にしたときのサイズは、カンプ改訂と合わせて確認する。
4. 既存の書体にはフォールバックを足していない（判断待ちのまま）。新しく足した `serif` にだけ `serif` を付けた。

### 人の判断待ち
1. theme の用途別角丸の名前（`tag` / `control` / `avatar`）でよいか。
2. 見出しの明朝のウェイト（今は Bold と Medium のまま）とサイズを、カンプ改訂のときに見直すか。

---

## 2026-12-17 再発防止策：利用範囲の線引きとテーマ専用装飾の分離

### 背景
データ表示を主とする別サイトで、デザインシステムに未定義の部品（グラフ、表、図のパネル、画面幅ごとのレイアウト）を AI がその場で補完した結果、表示崩れや細部の粗さ（AI slop）が発生した。あわせて、ポートフォリオ用の装飾（方眼、「+」罫線、章番号、明朝見出し）がそのまま別用途のサイトへ持ち込まれていた。

### 人の判断（決定済み・2026-12-17）

| # | 決定 | 区分 |
|---|---|---|
| H-5 | `DESIGN.md` に「確定しているもの／まだ無いもの」をカテゴリ別（トークン、部品、レイアウトとブレークポイント、グラフ・表など）に明記する | ユーザーの判断 |
| H-6 | デザインシステムに無い部品やレイアウト・図表が必要になったら、その場で作らず、先にデザインを起こしてオーナーの確認を取るルールにする | ユーザーの判断 |
| H-7 | ポートフォリオ用の装飾（方眼、「+」罫線、章番号の英語ラベル、明朝見出し等）は `portfolio` テーマ専用とし、ほかのサイトには持ち込まない | ユーザーの判断 |

### 運用ルール
- 共有スキル「デザインレビュー（AI slop防止）」（`ai-slop`）を UI 作業・レビュー前に必ず参照する。
- `DESIGN.md` の更新はオーナー確認後にリポジトリへ反映・コミットする。

---

## 2026-12-18 方針変更：ブランド要素の整理と入口・本文・出口の使い分け（H-7 の見直し）

### 背景（変更理由）
- デザインシステムを作りながらデザインを作ったため、ブランドの要素とポートフォリオ固有の飾りが混ざっていた。
- `markup-market` の改善案 v2 でヒーローを Slate の塗りにしたところ重すぎたため、ヒーローは白い方眼背景で軽さを保ちつつ、フッターを大きめの Slate 背景で締める構成へ整理した。
- ヒーローのない画面でブランド要素を外す案は採らなかった（明朝・方眼・「+」罫線もアイデンティティであり、どの画面にも入口と出口があるため）。

### 人の判断（決定済み・2026-12-18）

| # | 決定 | 区分 |
|---|---|---|
| H-8 | **H-7 の見直し**：ブランドの芯は Slate の基調色と Amber の差し色（塗りと線のみ・文字には使わない既存ルールは維持）とする。明朝の見出し・方眼・「+」罫線は `portfolio` 専用ではなく全テーマ共通のブランド要素とし、**画面の入口（ヒーロー、アプリのヘッダーや画面タイトル、始めの画面など）と出口（フッターや締めくくりの部分）**に集め、**本文や操作の部分（記事の本文、データ、フォーム、操作パネル）**は飾らずに読ませ、使わせる。ヒーローがあるページでは、白い方眼の背景に明朝の見出しを置き（Slate の塗りは重いので使わず、KPI などの大事な数字は文字の大きさと Amber の線で目立たせる）、フッターは Slate で少し大きめにする。どの画面にも入口と出口があるものとして扱い、このルールを避ける目的でヒーローやフッターを省かない。章番号・英語ラベル・図番号は良い悪いではなく「意味があるかないか」で使い分け、飾りとしては付けない | ユーザーの判断 |

---

## 2026-12-19 新ブランド方向性への刷新（H-8 の見直し）

### 背景（変更理由）
- Markup Market 案1 の見た目（太い濃紺の線、下にずらした硬い影、角丸の枠、線画イラスト）を基準に、ポートフォリオ・CSS・HTML Tips・Web開発・AIコーディング日報・CSSデザインスタジオのラフを作り、5つのプロダクトで共通させる要素と、プロダクトの種類ごとの強弱を決めた。
- ページを先に作ると、修正のたびに意図からずれやすかったため、ページより先に部品とルールを決める進め方にした。

### 人の判断（決定済み・2026-12-19）

| # | 決定 | 区分 |
|---|---|---|
| H-9 | **H-8 の見直し**。(1) 共通要素は、濃紺の線と文字、Amber（ボタン・塗りの強調・下線・タイトルの装飾記号のみ。本文の文字には使わない）、薄いアンバーのラベル、入口ラベルの小さな赤い点、入口や見せ場だけの薄いドット柄、角丸の枠と下にずらした硬い影、線画イラスト。(2) 濃紺の主色は `#1E293B`、`#364456` は説明文・ナビ用の補助色。(3) プロダクトを3タイプに分ける。メディアは 2px の太い線と 3px の硬い影、カードの角丸 12px、ゴシックの見出し。ポートフォリオは信頼感を優先して 1.5px の細い線と 2px の控えめな影、カードの角丸 10px、ドット柄は最初の画面だけ。作業ツールは飾りを上部バー・ボタン・選択中の表示に絞り、作業する欄は簡素にする。ボタンの角丸は共通で 8px。(4) 3タイプは `tokens/themes/` とは別の `tokens/types/`（`media` / `portfolio` / `tool`）に持つ。(5) サービス・メディア名はゴシック＋Amber の装飾記号。付ける場所はヒーローの大きいタイトルと作業ツールの上部バーだけで、ヘッダーの小さいサービス名には付けない。装飾記号は `aria-hidden="true"` の装飾として扱い、Amber を文字に使わないルールの明示的な例外とする。ポートフォリオのメイン文言はキャッチコピーなので、装飾記号なしの明朝。(6) 明朝はポートフォリオのメインのキャッチコピーだけに使い、章見出し（H2〜H4）はゴシック。(7) 「+」罫線は廃止する。フッターはポートフォリオだけ Slate を維持し、メディアと作業ツールは白地に濃紺の上線。(8) ヘッダー左のサービスアイコン（アンバーの角丸四角＋濃紺の線画）を、ファビコンとスマホのホーム画面アイコンにそのまま使う。(9) OGP 画像も新ブランドに合わせ、装飾記号つきの表記に統一する（以前の山かっこの表記から変更） | ユーザーの判断 |

### H-8 からの移行

| 項目 | H-8 | H-9 |
|---|---|---|
| 入口の背景 | 白い方眼 | 薄いドット柄 |
| 入口の見出し | 全テーマ明朝 | ゴシックが基本。ポートフォリオのキャッチコピーだけ明朝 |
| 影 | 影なし | 下にずらした硬い影 |
| 角丸 | タグ 2px、操作部品 4px | ボタン 8px、カード 10px / 12px、ラベルはカプセル |
| 「+」罫線 | 入口と出口に使う | 廃止 |
| フッター | 全テーマ Slate で少し大きめ | ポートフォリオだけ Slate。メディアと作業ツールは白地に濃紺の上線 |
| ブランドの芯 | Slate 基調＋Amber の差し色 | 濃紺の線と文字＋Amber の差し色（引き継ぎ。濃紺は `#1E293B`） |

### AI が行ったこと（ローカルのみ。コミット・プッシュはしていない）
- `tokens/core.json`: 角丸 `6` / `8` / `10` / `12`、線幅 `hairline` / `bold`、硬い影 `hard-sm` / `hard-md`、ドット柄の寸法、サービスアイコンの大きさを追加した。
- `tokens/themes/portfolio.json`: 濃紺 `ink`、薄いアンバー、赤、ドット柄の色を追加し、主色・本文の文字・強い線・アイコンを濃紺にした。説明文の色は Slate にした。装飾記号・ラベル・サービスアイコンなどの semantic を追加した。見出しの文字ロール（`heading-*`）をゴシックにし、`display-service` を追加した。用途別の角丸を、ラベルはカプセル、操作部品は 8px にした。
- `tokens/types/`: `media.json` / `portfolio.json` / `tool.json` を新しく作った。
- `scripts/build-tokens.mjs`: タイプの CSS（`build/css/type-<名前>.css`）と TypeScript の `typeValues` / `typeVars` / `typeNames` を出すようにした。`scripts/check-values.mjs` はタイプの CSS も検査する。
- `stylelint.config.mjs`: `background-image` を、トークンを使った値だけにする対象に加えた。
- `DESIGN.md`、`README.md`、`docs/ai-review-criteria.md`、Storybook の Docs を H-9 に合わせた。

### AI が判断したこと（変えたいときは言ってほしい）
1. 作業ツールの枠線と影は、ラフに合わせて上部バーとボタンを 2px・3px、作業欄の仕切りを 1.5px・影なしにした。カードの角丸は 12px にした。
2. 見出しの太さは、既存の bold（700）のままにした。ラフは 900 だが、太さの追加は決まっていない。
3. ゴシックの書体は、本文と同じ IBM Plex Sans JP にした。
4. `display-service` のサイズは仮置き。部品集で確認する。
5. ドットの半径 1px は、ラフの CSS から読み取った値。
6. ラベルの角丸を、ラフのカプセル形に合わせて `radius.full` にした。

---

## 2026-12-19 H-9 の仮置きへの回答

### 人の判断（決定済み・2026-12-19）

| # | 決定 | 区分 |
|---|---|---|
| H-9-1 | ヒーローのサービス名の大きさは PC 48px、SP 30px とする。`display-service`（PC）と `display-service-mobile`（SP）で持つ | ユーザーの判断 |
| H-9-2 | 見出しの太さは IBM Plex Sans JP の Bold（700）とする | ユーザーの判断 |
| H-9-3 | SP の基準幅は 390px とし、375px でも確かめる | ユーザーの判断 |
| H-9-4 | ポートフォリオのヘッダー左は、いったん氏名の文字だけにする（サービスアイコンは置かない） | ユーザーの判断 |
| H-9-6 | Primary ボタンのホバーの背景色は濃紺 `#1E293B`（`color.primitive.ink`）とする。`color.bg.action-hover` を `#111111` から変更した | ユーザーの判断 |

### まだ決まっていないこと
- なし（H-9 の暫定項目は 0 件）。

### AI が行ったこと（ローカルのみ。コミット・プッシュはしていない）
- `tokens/themes/portfolio.json`: `display-service` のサイズを 48px にし、`display-service-mobile`（30px）を追加した。`color.bg.action-hover` を濃紺にした。
- `DESIGN.md`: 上の決定と、SP の基準幅、ポートフォリオのヘッダー左、OGP の仮置きを書いた。
- Storybook: Typography と Colors の説明を合わせた。

---

## 2026-12-19 ナビ項目を押したときの背景色の確定

### 人の判断（決定済み・2026-12-19）

| # | 決定 | 区分 |
|---|---|---|
| H-9-5 | ナビ項目を押したときの薄い背景色は、薄いアンバー `#FEF3C7`（`color.bg.label`）とする。`color.bg.nav-pressed` として追加した | ユーザーの判断 |

### まだ決まっていないこと
- なし（H-9 の暫定項目は 0 件）。

---

## 2026-12-19 OGP 標準の確定（H-9-7、H-9-8）

### 人の判断（決定済み・2026-12-19）

- **H-9-7（ユーザーの判断）**：OGP 画像（1200×630px 基準）のアイコンサイズと余白比率を **案A** で正式標準として確定する。外周の薄いドット柄余白 `48px`（幅 4.0% / 高さ 7.6%）、内側白カード（枠線 `3px solid #1E293B`、硬い下影 `0 8px 0 #1E293B`、角丸 `20px`）、カード内側余白（サイト共通：上下 `52px`・左右 `56px`、号別・個別記事用任意テンプレート：上下 `44px`・左右 `56px`）、サービスアイコン（サイト共通：`88×88px`［高さ 14.0%、角丸 `18px`］、号別ヘッダー：`56×56px`［高さ 8.9%］）、タイトル `{ サービス名 }`（IBM Plex Sans JP Bold `64px`、`{ }` は `#EDA318` 装飾）。
- **H-9-8（ユーザーの判断）**：OGP 画像は毎日生成しない運用を基本とする。サイト共通 OGP 画像 1 枚（案A）をトップ・各号／各記事ページで共通利用し、個別ページでは `og:title`・`og:description`・`og:url` のメタタグのみ差し替える（CSS・HTML Tips も同様）。号別・個別記事用 OGP テンプレート（アイコン `56px`）は、特集記事など特に必要な場合のみ使う任意パターンとする。

### まだ決まっていないこと
- なし（H-9 の暫定項目は 0 件）。

---

## 2026-12-19 Storybook 第1弾 PR-2（Card / Hero）

対象: Card（`ods-card`）と Hero（`ods-hero`）。Header / Footer は含めない。PR-1 と同じく、共通 CSS が正で React は薄い包み。

### AI が行ったこと
- `src/components/card/`、`src/components/hero/`、静的 HTML 見本、Storybook のストーリーを追加した。
- 3タイプの差は props に持たず、`data-product-type` の `--type-*` で切り替える。
- 作業ツールのカードは、Figma 部品集と `tokens/types/tool.json` に合わせ、`--type-border-pane`（1.5px）と `--type-shadow-pane`（影なし）を使う。
- Hero の `{ }` は `aria-hidden="true"` の `<span class="ods-hero__brace">` で出す。portfolio では CSS で隠す。`showBrackets` で上書きできる。
- 明朝は portfolio のキャッチコピーだけ（`--type-font-hero` / `display-hero`）。SP は Figma どおり 30px。

### AI が判断したこと（変えたいときは言ってほしい）
1. リンクカードの hover は、計画案どおり薄いドット柄の地色（`--color-bg-pattern`）にした。
2. リンクカードの active は Button と同じく 2px 下げ、影を一段小さくする。portfolio / tool は影なし。
3. SP（`width <= 768px`）ではカード内側余白を 20px から 16px に詰める。375px では 12px。
4. Hero の `note` は PC ではコピーの右、SP では下に積む。Figma の線画イラスト見本そのものは部品に含めず、但し書きやコード例を入れる枠にした。
5. tool の Hero は Figma に無い。置く場合は media と同じゴシック＋`{ }` で表示し、ストーリーに「通常は上部バーが入口」と書いた。
6. portfolio のキャッチコピーは、`title` 内の改行で Figma どおり「設計と実装のあいだを、」のあとで折り返す。PC では見出し幅を `font.size.84` の11文字分に抑え、「仕組み」が途中で割れないようにした。

---

## 2026-12-20 ホバーと押下を案Bにする

### 人の判断（決定済み・2026-12-20）

オーナーが比較ボードの **案B（明るいアンバー）** で進めると決めた。H-9-6 の Primary ホバー色 `#1E293B` は、この決定で置き換える。

| 対象 | 案Bの値 |
|---|---|
| Primary ホバー | 背景 `#F5B83D`、文字 `#111111`。枠 `#1E293B` と硬い影は残す |
| Primary 押下 | 背景 `#DC920F`、文字 `#111111` |
| Secondary ホバー・押下 | 背景 `#FEF3C7`。別の色にはしない |
| 動き | ホバーで 1px 下げて影を 1px 縮める。押下で 2px 下げて影をさらに 1px 縮める。無効なボタンはホバー・押下で変えない |
| リンク付きカード | ホバー背景 `#F8F9FA`。ドット柄は付けない。動きと影はボタンと同じ |
| 作業ツールのリンク付きカード | 影なし。ホバーは背景だけ `#F8F9FA`。押下では動かさない。押下背景は `#F1F5F9` |
| ナビ・テキストリンク | ホバーで文字を `#1E293B` にし、アンバーの下線。押下背景は `#FEF3C7`（`--color-bg-nav-pressed`）。部品としてはまだ作らない |

### AI が行ったこと
- primitive に `amber.400`（`#F5B83D`）、`amber.600`（`#DC920F`）、作業ツール押下用の `slate.50`（`#F1F5F9`）を足した。
- semantic に `color.bg.action-hover`（差し替え）、`color.bg.action-active`、`color.bg.card-hover`、`color.bg.card-pressed-pane` を置いた。
- 1px の硬い影が無かったので、core に `shadow.hard-xs` を足した。ホバー移動用に `motion.distance.hover`（1px）も足した。
- タイプごとに、ホバー・押下で縮めた影 `type.shadow.*-hover` / `*-active` を足した。
- Button と Card の CSS、状態ストーリー、`DESIGN.md` と Colors の説明を案Bに合わせた。
- ナビとテキストリンクの部品は追加していない。案Bの振る舞いはこの記録に残し、比較用スクリーンショットの中だけで見本を出した。

---

## 2026-12-20 SPデザインの見直し方針

### 背景
- Storybook のヒーロー SP ストーリーを PC の画面幅で開くと、`@media (width <= 768px)` が当たらず、タイトルが PC サイズ（48px / 84px）のまま 390px の枠に入り、改行が崩れていた。
- 同じ理由で、SP のボタンが左寄せのまま幅がそろわず、不ぞろいに見えていた。
- Viewport の選択肢に 390px / 375px が無かった。

### 人の判断（決定済み・2026-12-20）
1. 指摘があるたびに個別修正せず、方針を固めてから進める。
2. 設計初期段階で、プロダクトの主な使われ方に合わせてデスクトップファーストかモバイルファーストかの方針を固める。どちらを優先する場合でも、SP 版を PC 版のオマケにしない。
3. ヒーローはファーストビューに収め、むやみにスクロールさせない。
4. ヒーローのタイトルは改行自体を禁止せず、成り行きの改行でファーストビューの大半を占めないようサイズ・改行位置を調整する。SP タイトル 30px を維持する。
5. ヒーロー SP の2ボタンは3案比較のうえ **候補C（各ボタン幅 240px・高さ 52px 相当・中央寄せ縦並び・間隔 12px）** を採用する。
6. ヒーロー以外の全部品でも SP での使いやすさを確認する。

### まだ決まっていないこと（PR #2 確認後に判断）
- メディア型ヒーローの入口ラベル文言（「毎日更新」か「HTML・CSS実装ガイド（仮）」か）
- 375px 説明文の語中折り返しの扱い
- CSS の書き方方針（モバイルファースト化・ブレークポイント共通化）と、ヒーロー以外の部品（Header・Card・Footer・Heading・List・Link/NavItem）の着手順

---

## 2026-12-20 Header SP と閉じるボタン（×）

### 人の判断（決定済み・2026-12-20）

オーナーが Header の SP 案と、開いたメニューの閉じるボタンを推奨案の × にすることを承認した。文字の「閉じる」は使わない。

- Header SP のメニューボタンは 44×44px。ヘッダーの高さ 60px は維持する。
- 開いたメニューのナビ項目は高さ 48px で、行全体を押せる範囲にする。
- メニューはヘッダーの下に重ねて出し、背面を Ink `#1E293B` の 40% の幕で覆う。開いているあいだは背面のスクロールを止める。
- 375px のヘッダー左右余白は 16px。
- 開いた状態の閉じるボタンは、閉じた状態と同じ位置・同じ大きさの 44×44px の白いボタンのまま、アイコンだけを × に切り替える。× は約 18.6×18.6px、線の太さ 2px、色は Ink。ボタンは白地、Ink の枠線 1.5px、角丸 6px。
- 読み上げ名は、閉じた状態が「メニューを開く」、開いた状態が「メニューを閉じる」。`aria-expanded` を切り替える。ボタンは1つ。`aria-controls` にメニューの id を指定し、アイコンには `aria-hidden="true"` を付ける。
- 閉じ方は、× ボタン、背面の幕のタップ、Esc、メニュー内リンクでの移動。

### まだ決まっていないこと
- Header 以外の残件（Card を含む）は、この記録の対象外。

---

## 2026-12-20 カード一覧の間隔と列

### 人の判断（決定済み・2026-12-20）

オーナーがカード同士の間隔と列の扱いを次のとおり選んだ。

- 744px 以下はモバイル。1列。カード同士の縦の間隔は 12px。
- 745〜1,024px は中間。列数は暫定案として2列とする。カード同士の縦の間隔は 16px。
- 1,025px 以上はデスクトップ。カード同士の縦の間隔は 16px。
- 左右に隣り合うカード同士の横の間隔は、縦の間隔と同じ 16px。
- デスクトップの列数は、掲載内容やレイアウトにより適宜検討する。列数を変える場合は、事前に確認する。列数ごとに部品のバリエーションは増やさない。
- 幅の切り替えは 744px を使う。744px 以下が 12px、745px 以上が 16px。オーナーが「744でお願いします」と確定した。

前提として、カード同士の縦の間隔をデスクトップ 16px、モバイル 12px に分ける方針が先にあり、その切り替え幅として 744px が選ばれた。

### まだ決まっていないこと
- 正式なブレークポイント定義、ダッシュボード・マルチカラム用のグリッド仕様、カード一覧以外の狭い画面での列の畳み方・横スクロール・折り返しの共通ルール。

---

## 2026-12-20 Footer・グラフ・機能アイコン・見出し・リンク・リスト

### 人の判断（決定済み・2026-12-20）

オーナーが確認案を承認した。見出し・リンク・リストも含める。レーダーチャートの表記は「レーダーチャート」とする。比較用の重複カードは部品に入れない。

### AI が行ったこと
- Footer、グラフ（棒・折れ線・ドーナツ・レーダー）、機能アイコン、見出し、リンク、リストを Storybook に追加した。
- ポートフォリオ入口のキャッチコピーは明朝・{ } なし、PC 48px、SP 30px にした。
- DESIGN.md の章7の状態表記は変えていない。

---

## 2026-12-23 メディア向け本文タイポグラフィ（案A：バランス）

### 人の判断（決定済み・2026-12-23）

オーナーが比較案のうち **案A（バランス）** を承認した。対象は `media` プロダクトタイプだけ。`portfolio` と `tool` の本文タイポグラフィは変えない。

| 項目 | 案A |
|---|---|
| 本文（`body-default`） | 文字サイズ `font.size.16`、行間 `font.lineHeight.body-practice` |
| 補足（`body-small`） | 文字サイズ `font.size.14`、行間 `font.lineHeight.body-note` |
| 1行の文字数上限（`--media-body-measure`） | `38ic`（全角38字相当）。利用例では ic 非対応向けに `38em` をフォールバックとして併記 |
| 段落間余白（`--media-paragraph-gap`） | `space.20` |

### AI が行ったこと
- `tokens/types/media.json` に、theme の本文ロールを上書きする `typography.body-default` / `typography.body-small` と、`media.body.measure` / `media.paragraph.gap` を追加し、`build/css/type-media.css` と `build/ts/tokens.ts` を再生成した。
- `tokens/themes/portfolio.json` は変更していない。portfolio / tool の本文の見た目（14px / 1.65、13px / 1.6）も変えていない。
- Storybook の既定が `data-product-type="media"` で、入れ子の portfolio / tool がメディアの本文変数を継承しないよう、`tokens/types/portfolio.json` と `tokens/types/tool.json` に theme と同じ `typography.body-default` / `typography.body-small` を再宣言した。
- Storybook に「トークン/メディア本文」を追加し、`data-product-type="media"` の適用例とポートフォリオ型との対比を載せた。本文の折り返しは `word-break: normal; overflow-wrap: anywhere;`。
- `DESIGN.md`、`README.md`、Types / Typography の Docs を合わせた。

---

## 2026-12-27 週次候補の文書反映

### 人の判断（決定済み・2026-12-27）

オーナーが週次候補14件を承認した。今回の反映範囲は、`DESIGN.md`、`DECISIONS.md`、作業メモのドキュメント整備だけ。トークン値と CSS 生成物は変えない。

| # | 決定 | 区分 |
|---|---|---|
| 1 | `DESIGN.md` 4章のルールを `[Must]` / `[Should]` / `[Avoid]` の3段階で書く。`[Avoid]` には例外条件と代替手段を併記する。8章は `[Must]` を先頭に並べる | ユーザーの判断 |
| 2 | 2章で「変わらない原則」と「今のAIの癖を抑える暫定ルール」を分ける。モデル更新の節目に暫定ルールを棚卸しし、不要なものを削る | ユーザーの判断 |
| 3 | 書体のウェイト方針、対象読者を根拠にした最小文字サイズ、使わない雰囲気（Anti-theme）を具体化する。値はトークン名で参照する | ユーザーの判断 |
| 4 | ドリフトの4類型の点検と、新しい部品の前に既存バリアントを確認することを、8章に足す | ユーザーの判断 |
| 5 | 面の4役割、面の色と hover の重ね色を別トークンにする方針、古い書き方を複製しない方針、影と枠線の扱いを5章に足す | ユーザーの判断 |
| 8 | 部品台帳に「使う場面」「使ってはいけない場面」「似た部品との使い分け」を足す | ユーザーの判断 |
| 9 | 技術の制約による見送りと、デザインとしての禁止を分ける。見送るときは「実現したかった体験」と「制約が起きた条件」を残す | ユーザーの判断 |
| 11 | 部品を使うときの短い手引きを7章の前文に足す | ユーザーの判断 |
| 12 | OK/NG を数値・コードで決められる観点はコードから判定する。確認すべき組み合わせと判定結果が1対1でそろったかをプログラムで確かめる。見た目比較は Storybook のクロームなし単体URLで突き合わせる | ユーザーの判断 |
| 14 | Figma MCP の作業手順は `docs/figma-mcp-workflow.md` に分離する。`DESIGN.md` 2章からは1行で参照する。現在の運用は HTML / Storybook が既定で、Figma は相談のうえ併用する | ユーザーの判断 |

今回の文書反映に含めなかった番号（6、7、10、13）は、この記録では扱わない。

### `#14` の分離配置判断

- Figma MCP の呼び出し予算、書き込みのまとめ方、スクリーンショット枚数、並列数、レート制限時の待ち、`whoami` 確認、ファイル整備は、日常の UI 実装で毎回読む `DESIGN.md` には長く書かない。
- 手順の正本は `docs/figma-mcp-workflow.md` に置く。`DESIGN.md` 2章は、HTML / Storybook が既定であることと、Figma を使うときはその文書を読むことだけを書く。

### AI が行ったこと

- `DESIGN.md` の2章、4章、5章、7章、8章を、上の決定に合わせて更新した。生の値は書かず、トークン名と既存の判断記録を参照した。
- `docs/figma-mcp-workflow.md` を新設した。
- `README.md` の構成一覧に、新しい手順書を足した。
- 作業メモ `docs/weekly-docs-2026-12-27.md` に、今回の反映範囲と確認結果を残した。
- `tokens/`、`build/`、部品の CSS は変更していない。

### ウェイトの確認（トークンは変えていない）

`tokens/core.json` と `tokens/themes/portfolio.json` を確認した。文字ロールが参照しているウェイトは次のとおり。

- `font.weight.regular`：本文、章リード、ナビ、通常の等幅ラベル
- `font.weight.medium`：ボタン、リスト見出し、事例タイトル、FAQ の質問、強調した等幅ラベル
- `font.weight.bold`：章タイトル、小見出し、入口の大きいタイトル、ポートフォリオのキャッチコピー（H-9-2）
- `font.weight.extralight`：`display-contact` と `display-numeral` だけ
- `font.weight.light`：core に段階としてはあるが、いまの文字ロールは参照していない

### 人の判断待ち（オーナー確認候補）

1. `font.weight.light` を core に残すか。いまの文字ロールは使っていない。削除はしていない。
2. 面の役割 `inset` と `float` に、専用の semantic トークンを足すか。いまは既存の `color.bg.*` を当て、足りなければ提案する方針にした。

### 今後の段階的検討項目

- `#10` 評価シナリオの整備
- 面の役割に合わせたトークン追加の要否（上の判断待ち2）

## 2026-12-27 確認抜け検証とコード判定（週次候補 #12）

### 人の判断（決定済み・2026-12-27）

オーナーが週次候補 `#12` を承認した。OK / NG を数値・コードで決められる観点は、スクリーンショットではなくコードから判定する。確認すべき組み合わせ（対象 × 観点）と判定結果が1対1でそろったかをプログラムで確かめ、抜け・重複・対象外ID・根拠漏れを機械的に検出する。

### AI が行ったこと

- 確認マトリクス `docs/review-coverage-matrix.json` を追加した。対象は `DESIGN.md`、部品 CSS、Storybook の CSS、見本 CSS、Docs 用 CSS、トークン。観点は、`DESIGN.md` の生値禁止、`transition` / `transition-property` の `all` 禁止、本文の `word-break: auto-phrase` 禁止、primitive 色の直接参照禁止、Stylelint、トークンと生成 CSS の一致。
- `scripts/run-code-review.mjs` が、上記の観点をリポジトリの実ファイルから判定し、`{ target, checkId, status, evidence, reason? }` の配列を出す。
- `scripts/verify-review-coverage.mjs` が、マトリクスと判定結果を1対1照合する。抜け、重複、未定義、根拠漏れ、不合格があれば差分レポートを出して非ゼロ終了する。
- `scripts/check-review-coverage.mjs` と `test/review-coverage/` で、正常系と、抜け・重複・未定義ID・根拠漏れ・`fail` 混入の異常系を検査する。違反見本 `test/stylelint/bad.css` をコード判定ランナーが検出することも確かめる。
- npm スクリプト `review:code`、`verify:review-coverage`、`test:review-coverage` を追加し、`npm test` と `npm run check` から確認抜け検証まで通るようにした。
- `DESIGN.md` 8章のコマンド欄と `README.md` に使い方を書いた。`DESIGN.md` には生の値を書いていない。
- トークン値、部品の見た目、`build/` の生成物は変えていない。
