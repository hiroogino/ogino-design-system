# DESIGN.md（ひな型）— Ogino Design System

> 状態: **ひな型**。2026-12-19 に、オーナーが承認した新ブランド方向性（`DECISIONS.md` の H-9）を反映した。リポジトリへの反映はオーナーの最終確認後に行う。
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
| `tokens/types/media.json` / `portfolio.json` / `tool.json` | プロダクトの3タイプ（メディア・ポートフォリオ・作業ツール）のトークン（値の正本。H-9 で追加） |
| `build/css/core.css` | core の CSS 変数（生成物。手で編集しない） |
| `build/css/theme-portfolio.css` | portfolio テーマの CSS 変数（生成物。手で編集しない） |
| `build/css/type-<名前>.css` | タイプの CSS 変数（生成物。手で編集しない） |
| `build/ts/tokens.ts` | TypeScript の定数（生成物。スタイルには `coreVars` / `themeVars` / `typeVars` を使い、生の値を持つ `coreValues` / `themeValues` / `typeValues` は使わない） |
| `docs/ai-review-criteria.md` | AI 出力レビュー基準（実装方針とチェックリスト） |
| 共有スキル `ai-slop` | デザインレビュー（AI slop防止）。UI 作成・改修・レビューの前に必ず読む |
| `DECISIONS.md` | 判断の記録（誰が何を決めたか、判断待ちの項目） |
| `README.md` | 構成、読み込み方、コマンド |
| `stylelint.config.mjs` / `examples/lint-sample.css` | 機械検査のルールと、通る CSS の書き方の見本 |
| Storybook | https://hiroogino.github.io/ogino-design-system/ （トークン一覧、Colors、Typography、AI 出力レビュー基準） |
| Figma | [Ogino Design System](https://www.figma.com/design/w9lHfjVDuxudNalrysP1ol)（変数、Components ページ） |
| デザインの基準 | 2026-12-19 にオーナーが承認した新ブランド方向性（Markup Market 案1 の見た目をもとにした5プロダクトの比較ラフ）。それより前の基準は、ポートフォリオのカンプ v3.1 と 2026-12-17 の「C+A 明朝・SP-3」だった |

## 2. 役割分担と変更ルール

- **コンポーネントの設計判断・レビューはオーナー（人）が担当し、実装・状態バリエーション・アクセシビリティ確認・Storybook 登録・PR 作成は AI が担当する。土台（トークン生成、検査、Storybook の設定）と監査も AI が担当する。**
- AI は次のことを**勝手にしない**。
  - 新しいトークン、生の値、影、角丸、書体スタイル（文字ロール）の追加
  - タイプ（`tokens/types/`）の値の変更や、タイプの追加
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

### 3層構造

| 層 | 置き場所 | 中身 |
|---|---|---|
| core | `tokens/core.json` | 全アプリ共通。余白、文字サイズ、ウェイト、行間、字間、角丸、影、線、ドット柄の寸法、モーション、サイズ |
| theme | `tokens/themes/<名前>.json` | アプリごと。色（primitive と semantic）、書体、文字ロール（typography）、用途別の角丸 |
| type | `tokens/types/<名前>.json` | プロダクトの種類ごと（`media` / `portfolio` / `tool`）。枠線の太さ、硬い影、カードの角丸、見出しと入口タイトルの書体、フッターの色。H-9 で追加。メディア型だけ、本文の文字ロール上書きと行長・段落間余白も持つ（2026-12-23 案A） |

- テーマは現在 `portfolio` だけ。今後 `solalu`（SOLALU GALLERY）などを追加する予定。
- テーマを追加するときは `tokens/themes/` に JSON を置き、semantic の名前は portfolio と同じにする（README「テーマを追加する」）。追加はオーナーの承認を得てから行う。
- タイプは、テーマ（色・書体）とは別の軸として持つ。どのアプリも、テーマを1つ、タイプを1つ選ぶ。タイプのトークンは、原則として core とテーマのトークンを参照する。メディアの `--media-body-measure` だけは、全角字数の単位が必要なため type 側で値を持つ。
- 3タイプの JSON は、同じ名前のトークン（`type.border.frame` など）に、タイプごとの値を入れる。本文の `typography.body-default` / `typography.body-small` は3タイプとも持ち、メディアだけ案Aの値にする。`media.body.measure` / `media.paragraph.gap` はメディア型だけが持つ。

### 読み込み順

- CSS は **core → theme → type の順**で読み込む。theme の文字ロールが core の変数を参照し、type が core と theme の変数を参照しているため。
- theme の CSS は、テーマを1つだけ使うアプリでは `:root` に効く。`<html data-theme="portfolio">` のように属性を付けると、その中ではそのテーマが必ず勝つ。
- type の CSS は、`data-product-type` を付けた要素の中だけに効く（例: `<html data-theme="portfolio" data-product-type="media">`）。属性を付けないと、タイプの変数（`--type-*`）は使えない。

### primitive と semantic

- 色は **semantic（役割の名前）を使う**。例: `var(--color-bg-default)`、`var(--color-text-primary)`。
- **primitive（`--color-primitive-*`）は直接使わない。** primitive は semantic が参照するための素材。
- semantic の名前はブランドに依存しない。テーマが変わっても同じ名前で別の値が当たる。

### 変数名の対応

- JSON のパスを kebab-case にしたものが CSS 変数名になる（例: `color.bg.default` → `--color-bg-default`）。
- 文字ロールは `--typography-<ロール>-font-family`、`-font-weight`、`-font-size`、`-line-height`、`-letter-spacing` に分かれて出る（そのロールが持つ項目だけ）。

## 4. ブランド・ビジュアルの重要ルール

2026-12-19 にオーナーが承認した新ブランド方向性（`DECISIONS.md` の H-9）に基づく。H-8 の方眼・「+」罫線・影なし・全テーマ明朝の入口は、この章の内容に置き換わった。

### 共通要素

- **濃紺の線と文字**：線と見出し・本文の文字は濃紺（`color.border.frame`、`color.text.primary`）。説明文とナビは Slate（`color.text.secondary`）を補助色として使う。
- **Amber**：ボタンの塗り、塗りの強調、下線、サービスタイトルの装飾記号に使う。下の「Amber」を参照。
- **薄いアンバーのラベル**：タグ・バッジは、薄いアンバーの地（`color.bg.label`）に濃紺の文字と細い枠、カプセル形（`type.radius.label`）。
- **ナビ項目を押したときの背景**：薄いアンバー（`color.bg.nav-pressed`。`color.bg.label` と同じ色）。2026-12-19 確定。
- **小さな赤い点**：入口ラベル（「毎日更新」など、入口に置く短いラベル）に少量使う（`color.mark.dot`）。装飾なので、点だけで意味を伝えない。
- **薄いドット柄**：入口（ヒーロー、作業ツールのプレビュー面など）や見せ場だけに置く（`color.bg.pattern`、`color.pattern.dot`、`pattern.dot.*`）。本文や操作の部分には広げない。ポートフォリオは最初の画面（ヒーロー）だけ。
- **角丸の枠と、下にずらした硬い影**：カードやボタンは、濃紺の枠と、ぼかさずに下へずらした影（`shadow.hard-*`）を持つ。影の色は `color.shadow.hard`。
- **線画イラスト**：濃紺の線を基本に、白・薄いアンバー・アンバーの塗りと小さな赤い点を使う。入口や見せ場に置く。

### 3タイプの使い分け

| 項目 | メディア（`media`） | ポートフォリオ（`portfolio`） | 作業ツール（`tool`） |
|---|---|---|---|
| 対象 | Markup Market、CSS・HTML Tips、Web開発・AIコーディング日報 | ポートフォリオ | CSSデザインスタジオなど |
| 枠線 | 太い線（`type.border.frame`） | 細い線（`type.border.frame`） | 上部バーとボタンは太い線、作業欄の仕切りは細い線（`type.border.pane`） |
| 硬い影 | `type.shadow.raised`（`shadow.hard-md`） | `type.shadow.raised`（`shadow.hard-sm`、控えめ） | ボタンに付ける。作業欄は付けない（`type.shadow.pane`） |
| カードの角丸 | `type.radius.card`（`radius.12`） | `type.radius.card`（`radius.10`） | `type.radius.card`（`radius.12`） |
| ボタンの角丸 | `type.radius.control`（`radius.8`） | 同じ | 同じ |
| ドット柄 | ヒーロー・見せ場 | 最初の画面（ヒーロー）だけ | プレビュー面 |
| 入口の大きいタイトル | ゴシック＋装飾記号 | 明朝、装飾記号なし（キャッチコピー） | 上部バーのサービス名はゴシック＋装飾記号 |
| 見出し（H2〜H4） | ゴシック | ゴシック | ゴシック |
| 飾りの範囲 | 入口と見せ場 | 入口 | 上部バー・ボタン・選択中の表示だけ。作業欄は飾らず簡素にする |
| フッター | 白地に濃紺の上線（`type.footer.*`） | Slate の背景を維持（`type.footer.*`） | 白地に濃紺の上線（`type.footer.*`） |

- 「+」罫線は H-9 で廃止した。使わない。

### Amber（`color.accent.*`、`color.bg.accent`）

- Amber は**ボタンの塗り、塗りの強調、下線、サービスタイトルの装飾記号**に使い、**本文や見出しの文字には使わない**。
- **装飾記号は、Amber を文字に使わないルールの明示的な例外**。ヒーローの大きいタイトルと、作業ツールの上部バーのサービス名に付ける装飾記号だけが対象（`color.accent.symbol`）。ヘッダーの小さいサービス名には付けない。詳しくは下の「タイトルの装飾記号」を参照。
- **白い背景（`color.bg.default`）の上の Amber は装飾だけ**（区切り線、塗りのアクセントなど）。意味を持つアイコンや状態表示には使わない。
- **意味を持つ Amber のアイコンは Slate の背景（`color.bg.inverse`）の上で使う。**
- 承認済みの装飾の例外は次の3か所と、上の装飾記号。**広げない。** 広げるときはオーナーの承認を得て `DECISIONS.md` に残す。
  1. FAQ の開いた項目の chevron-up（`color.accent.icon`）
  2. WorkCard の開いた行の arrow-right（`color.accent.icon`）
  3. ナビ項目の Hover / Active の下線（`color.accent.line`）
- 例外の3か所では、状態や意味が Amber 以外（アイコンの向き、背景色、文字色、番号の色、ラベルの太さ）でも伝わるため、Amber を装飾として扱う。

### タイトルの装飾記号

- サービス・メディア名の大きいタイトルは、ゴシック体で書き、前後を Amber の装飾記号「{ }」で囲む。
- 付ける場所は、**ヒーローの大きいタイトル**と**作業ツールの上部バーのサービス名**だけ。ヘッダーの小さいサービス名には付けない。
- ポートフォリオのメイン文言（キャッチコピー）はサービス名ではないので、装飾記号を付けず、明朝で書く。
- Markup Market は、本番に反映するときに装飾記号を付けた表記にそろえる。
- 装飾記号は飾りなので、読み上げと検索の対象にしない。

```html
<h1 class="service-title">
  <span class="service-title__mark" aria-hidden="true">{</span>
  CSS・HTML Tips
  <span class="service-title__mark" aria-hidden="true">}</span>
</h1>
```

- 装飾記号は `aria-hidden="true"` を付けた要素で書く。CSS の `::before` / `::after` で出すと、読み上げ環境によっては記号まで読まれるため使わない。
- ページの `<title>` には装飾記号を入れない。OGP 画像では、新ブランドに合わせて装飾記号つきの表記に統一する。

### サービスアイコン・ファビコン・ホーム画面アイコン

- 各サービスのヘッダー左に置く**アンバーの角丸四角＋濃紺の線画**のサービスアイコン（`size.icon.header`、`color.bg.icon`、`color.icon.brand`、角丸 `radius.6`）を、そのままファビコンとスマホのホーム画面アイコンに使う。線画はサービスごとに違う。
- 元データは SVG 1ファイル。ヘッダーのアイコンと同じものを使う。

| 用途 | ファイル | 備考 |
|---|---|---|
| ファビコン | `favicon.svg`、`favicon.ico`（16 / 32 / 48px） | SVG をそのまま縮小する。小さいサイズで線画がつぶれる場合は、オーナーに確認する |
| Apple Touch Icon | `apple-touch-icon.png`（180×180px） | iOS が角を丸めるので、外側の余白は透明にせず地の色で埋める |
| Webアプリのアイコン | `icon-192.png`、`icon-512.png`、maskable 用 512×512px | maskable は、中央の安全な範囲（直径 80% の円）に絵を収める |
| manifest | `site.webmanifest` | アイコンの一覧とテーマ色を書く |

- **OGP 画像も新ブランドに合わせ、装飾記号を付けた表記に統一する。** 以前の山かっこの表記は使わない。
- **ポートフォリオのヘッダー左は、いったん氏名の文字だけにする**（サービスアイコンは置かない）。2026-12-19 確定。
- OGP 画像のアイコンの大きさと余白の比率は、**案A** で正式標準として確定した。H-9 の暫定項目は 0 件。具体的な寸法は `DECISIONS.md` の H-9-7 に記録する（このファイルには生の値を書かない）。
- OGP の運用は、毎日画像を生成しない。サイト共通の OGP 画像 1 枚をトップと各号／各記事ページで使い、個別ページでは `og:title`・`og:description`・`og:url` のメタタグだけを差し替える。号別・個別記事用の OGP テンプレートは、特集記事など特に必要なときだけ使う任意パターンとする。

### フォーカスリング

- `:focus-visible` のスタイルを必ず用意し、フォーカスが見えるようにする。
- 色: 通常の背景では Slate（`color.border.focus`）。**Slate の背景（`color.bg.inverse`）の上では Amber（`color.border.focus-inverse`）**。
- 太さ: `border.width.focus`。要素との隙間: **`border.offset.focus`**（`outline-offset` に使う）。
- 書き方: `outline: var(--border-width-focus) solid var(--color-border-focus); outline-offset: var(--border-offset-focus);`（Slate の背景では色を `var(--color-border-focus-inverse)` にする）。
- 硬い影の付いたボタンでも、フォーカスリングは影とは別に見えるように隙間を空ける。

### 角丸・枠線・影

- 角丸は core の段階（`radius.none`、`radius.6`、`radius.8`、`radius.10`、`radius.12`、`radius.full`）を使う。`radius.2` と `radius.4` は H-9 より前の部品用で、新しい部品には使わない。
- 用途ごとの角丸は、ボタンなどの操作部品が `type.radius.control`、カードが `type.radius.card`、ラベルが `type.radius.label`（theme の `radius.control` / `radius.tag` も同じ段階を指す）。円形のプロフィール写真は theme の `radius.avatar`。
- 枠線の太さは、タイプの `type.border.frame` / `type.border.control` / `type.border.pane` を使う。色は `color.border.frame`。
- 影は、下にずらした硬い影（`shadow.hard-xs`、`shadow.hard-sm`、`shadow.hard-md`）だけを使う。どれを使うかはタイプの `type.shadow.*` で決まる。ホバーと押下では影を 1px ずつ縮める。影を付けない場所は `shadow.none`。ぼかした影は使わない。
- `box-shadow` には `var(--type-shadow-raised)` のようにトークン1つで書く。
- 段階にない角丸や、トークンにない影を新しく足さない。1辺だけの境界線と角丸を組み合わせたカード装飾もしない。

### 書体・文字

- 書体は4種類。日本語の本文・ボタン・見出しは `font.family.jp`、英語ステートメントや大きな数字は `font.family.latin`、ラベル・番号・メタ情報は `font.family.mono`、明朝は `font.family.serif`（Noto Serif JP）。
- **明朝は、ポートフォリオのメインのキャッチコピー（`display-hero`）だけに使う。** 章見出し（H2〜H4）を含むほかの見出しは、3タイプともゴシック（`type.font.heading`）。
- 入口の大きいタイトルの書体は `type.font.hero` で決まる。
- 文字は、できるだけ**文字ロール（`typography.*`）**を使い、書体・ウェイト・サイズ・行間・字間をばらばらに組み合わせない。
- 日本語に欧文の文字組みを当てない。和文の字間は指定なしか詰めで、字間を広げるのは等幅のラベルだけ。語の途中で改行しない。
- 文字の色に Amber を使わない（装飾記号だけが例外）。

### 動き（モーション）

- 時間・イージング・移動量・不透明度は `motion.*` のトークンを使う。
- ホバー時の移動量は `motion.distance.hover-max` を超えない。
- スクロール連動の演出は `animation-timeline: scroll()` / `view()` を使い、JS で自作しない。未対応ブラウザーでも演出なしで成り立つようにする。

### デザインの方向

- 紫グラデーション、半透明カード、ベージュ背景＋赤茶の明朝体など、AI 製デザインの定番に寄せない。
- 絵文字の乱発、お決まりの色のラベル、根拠のない数値の羅列をしない。同じ情報を繰り返さない。

### 配置してよい要素の基本ルール

情報の階層は**文字組み（タイポグラフィ）と余白の広さ**で作ることを基本とし、画面に置いてよい要素は次の範囲にとどめる。

- テキスト（オーナーまたは仕様で提供された見出し・本文・ラベル）
- 単色の背景（semantic トークンのみ）と、入口・見せ場だけの薄いドット柄
- オーナーまたは仕様で指定された画像・図表（グラフ、表など）と、入口や見せ場の線画イラスト
- トークンで定義された枠線・区切り線（`type.border.*`、`border.width.*`、`color.border.*`）と、トークンで定義された硬い影
- 機能上必要な最小限のアイコン（外部リンクの矢印、開閉の chevron、検索の虫眼鏡など）と、ヘッダー左のサービスアイコン
- 薄いアンバーのラベルと、入口ラベル（赤い点つき）
- 情報構造上カードが適している部品（一覧アイテムや指標のまとまりなど。余白埋めや見た目のための安易なカード化、全セクションの3カラムカード化はしない）

#### 入口・本文・出口の使い分け

ドット柄・赤い点つきの入口ラベル・線画イラスト・装飾記号は、**画面の入口（ヒーロー、作業ツールの上部バーやプレビュー面など）と見せ場**に集め、**本文や操作の部分（記事の本文、データ、フォーム、作業ツールの作業欄）**は飾らずに読ませ、使わせる。

- **入口**：薄いドット柄の上に、入口ラベルと大きいタイトルを置く。メディアは装飾記号つきのゴシック、ポートフォリオは装飾記号なしの明朝。
- **本文・操作の部分**：飾らず、白い背景で読ませ、使わせる。
- **出口（フッター）**：ポートフォリオは Slate の背景を維持する。メディアと作業ツールは白地に濃紺の上線。

ブランド要素であっても、**中身に合うか考えずに付けず、使う場所と量を絞る**。上の範囲にない装飾（指定外のピル型バッジ、背景のぼかし円・装飾 SVG・グラデーションなど）は、余白を埋める目的で足さない。必要だと判断した場合は、理由と案を出してオーナーの確認を取る。

### 画面幅

- SP の基準幅は **390px**（`size.canvas.mobile`）。部品や画面を確認するときは、390px を基準にし、**375px でも崩れないかを確かめる**。
- ブレークポイントはトークンに入れない（従来どおり）。
- カード一覧の切り替え幅は、トークンに入れず実装の CSS に書く。744px 以下をモバイル、745〜1,024px を中間、1,025px 以上をデスクトップとする。

### カード一覧の間隔と列

- 対象は、カード同士の間隔と列の扱い。カード内部の要素同士の間隔（`.ods-card` の `gap`）と、カードの内側余白は含めない。
- モバイル（744px 以下）は1列。カード同士の縦の間隔は `--space-12`。
- 中間（745〜1,024px）の列数は、暫定案として2列とする。カード同士の縦の間隔は `--space-16`。
- デスクトップ（1,025px 以上）は、カード同士の縦の間隔を `--space-16` とする。列数は、掲載内容やレイアウトにより適宜検討する。列数を変える場合は、事前に確認する。列数ごとに部品のバリエーションは増やさない。
- 左右に隣り合うカード同士の横の間隔は、縦の間隔と同じ `--space-16`。
- CSS はデスクトップファーストかモバイルファーストかを、この一覧のためだけに固定しない。4章「SP（スマートフォン）での設計方針」どおり、プロダクトの主な使われ方に合わせて選ぶ。

### SP（スマートフォン）での設計方針

- **設計初期段階で、プロダクトの主な使われ方に合わせてデスクトップファーストかモバイルファーストかの方針を固める。** 例：X からのリンクなどスマホ閲覧が中心のメディアは SP を重視し、作業ツールのように PC 操作が中心のものは PC を重視する。
- **どちらを優先する場合でも、SP 版を PC 版のオマケにしない。** PC の画面を幅だけ縮めたものを SP 版とせず、SP の並べ方・文字の大きさ・余白・押しやすさを SP に合わせて設計する。
- ヒーローはファーストビューに収める。開いた直後にむやみにスクロールさせない。ヘッダーを含めた高さと、スマホブラウザの表示領域を考えて確かめる。
- ヒーローのタイトルは、改行そのものを禁止しない。成り行きの改行でファーストビューの大半をタイトルが占めないように、文字の大きさと改行位置を調整する。SP タイトルは確定済みのサイズを維持する。
- ヒーローの2つのボタン（SP）は、**幅をそろえて中央寄せにした縦並び（候補C）** とする。具体的な数値は `DECISIONS.md` とヒーローの CSS を参照する。
- すべての部品（ボタン、カード、ラベル、ヘッダー、フッター、見出し、リスト、リンク、ナビを含む）で、SP での使いやすさを 390px 基準・375px 検証で確かめる。見る項目は、タップ領域と間隔、文字の大きさと行間、語中折り返し、行末1文字落ち、余白、横スクロール・見切れ、ヘッダーメニューの開閉。
- Storybook 等での SP 確認は、実際の画面幅を 390px / 375px にして行う。
- 進め方: 指摘があるたびに個別に直さず、方針を固めてからまとめて進める。

### 番号・英語ラベル・図番号の使い分け

章番号、英語ラベルの併記、図番号（`FIG.` 等）は、一律に禁止するのではなく**意味があるかないか**で使い分ける。

- **使ってよい場面**：上から順に読ませたい章立て、本文から「図3を参照」のように番号で指し示したい図表、英語ラベルを併記することで読者の理解や検索が助かる場面
- **避ける場面**：参照も順序の必然性もないのに全セクションへ機械的に振る番号、日本語だけで十分な見出しへの飾りとしての英語ラベル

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
| 角丸 | `--radius-none` / `--radius-6` / `--radius-8` / `--radius-10` / `--radius-12` / `--radius-full` | 角丸の段階。`none` は角丸なし、`full` は完全な円・カプセル。`--radius-2` / `--radius-4` は H-9 より前の部品用 |
| 線の太さ（枠） | `--border-width-hairline` / `--border-width-bold` | 細い枠線（`--border-width-icon-stroke` と同じ太さ）、太い枠線（`--border-width-focus` と同じ太さ）。どのタイプで使うかはタイプ側で決める |
| 影 | `--shadow-none` / `--shadow-hard-xs` / `--shadow-hard-sm` / `--shadow-hard-md` | 影なし、1px の硬い影（ホバー・押下）、控えめな硬い影（ポートフォリオ）、硬い影（メディア・作業ツールのボタン）。硬い影の色は theme の `--color-shadow-hard` |
| ドット柄 | `--pattern-dot-radius` / `--pattern-dot-gap` | ドットの半径と間隔 |
| サービスアイコン | `--size-icon-header` | ヘッダー左のサービスアイコンの大きさ |
| 線の太さ | `--border-width-default` / `-icon-stroke` / `-focus` | 区切り線・罫線・タグ枠、アイコンの線、フォーカスリングの太さ |
| フォーカスの隙間 | `--border-offset-focus` | フォーカスリングと要素の間の隙間 |
| モーションの時間 | `--motion-duration-hover` / `-hover-slow` / `-count-up-min` / `-count-up-max` | ホバー、FAQ の開閉・スクロール、カウントアップの下限・上限 |
| イージング | `--motion-easing-out` / `-emphasis` | 標準の動き、カウントアップなど強調する動き |
| 移動量・不透明度 | `--motion-distance-hover` / `--motion-distance-hover-max` / `--motion-opacity-dimmed` | ホバー時の移動量（1px）、押下を含む移動量の上限（2px）、リスト行ホバー時に他の行を薄くする不透明度 |
| サイズ | `--size-canvas-*` / `--size-gutter-*` / `--size-container-desktop` | カンプの画面幅、左右余白、本文の最大幅。SP の基準幅は `size.canvas.mobile`（390px）。確認は 390px を基準にし、375px でも行う |
| ブレークポイント | （なし） | トークンに入れない方針。切り替え幅は実装のときに決め、決まったら記録する |

### theme（`build/css/theme-portfolio.css`）

| カテゴリ | CSS 変数 | 用途 |
|---|---|---|
| primitive | `--color-primitive-*` | semantic の素材。**直接使わない** |
| ブランド | `--color-brand-primary` | ブランドの主色。用途が決まっているときは text / icon / bg の semantic を優先する |
| 背景 | `--color-bg-default` / `-surface` / `-inverse` / `-accent` / `-accent-weak` / `-action-hover` / `-action-active` / `-card-hover` / `-card-pressed-pane` | 基本の背景、面（開いた事例など）、暗い背景（Contact・Footer）、アクセントの塗り（CTA）、弱いアクセントの面、Primary ボタンのホバー（明るいアンバー）、Primary ボタンの押下（深いアンバー）、リンク付きカードのホバー、作業ツールのリンク付きカードの押下 |
| 文字 | `--color-text-primary` / `-secondary` / `-muted` / `-accent` / `-on-accent` / `-inverse` / `-inverse-muted` | 見出し・本文、説明文、ラベル・番号、章ラベルなどの強調、アクセントの塗りの上の文字、暗い背景の文字と補助文字 |
| 線 | `--color-border-strong` / `-default` / `-subtle` / `-inverse` / `-focus` / `-focus-inverse` | セクション上端・リスト罫線、弱い罫線、さらに弱い罫線、暗い背景の上の線、フォーカスリング、Slate の背景の上のフォーカスリング |
| アクセント | `--color-accent-fill` / `-line` / `-icon` | Amber。下線マーカーやブランドマーク、線、アクティブ状態のアイコンやドット（4章のルールに従う） |
| アイコン | `--color-icon-default` | 通常のアイコン |
| バー | `--color-bar-track` / `-practice` / `-learning` | スキルバーの土台、Practice 区分、Learning 区分 |
| 書体 | `--font-family-jp` / `-latin` / `-mono` / `-serif` | 日本語（本文・ボタン・見出し）、欧文、等幅、ポートフォリオのキャッチコピーの明朝（`serif`） |
| 文字ロール | `--typography-<ロール>-*` | 下の表 |
| 角丸（用途別） | `--radius-tag` / `--radius-control` / `--radius-avatar` | portfolio テーマでの使い分け。core の段階（`--radius-full` / `--radius-8`）を参照する |
| 枠・影・ラベルなどの色（H-9） | `--color-border-frame` / `--color-shadow-hard` / `--color-bg-label` / `--color-bg-pattern` / `--color-pattern-dot` / `--color-mark-dot` / `--color-accent-symbol` / `--color-bg-icon` / `--color-icon-brand` | 濃紺の枠、硬い影、薄いアンバーのラベル、ドット柄の地と点、赤い点、装飾記号、サービスアイコンの地と線画 |

### type（`build/css/type-<名前>.css`）

`[data-product-type="<名前>"]` に効く。3タイプとも同じ名前を持つ。メディア型だけ、本文用の変数を追加で持つ。

| カテゴリ | CSS 変数 | 用途 |
|---|---|---|
| 枠線 | `--type-border-frame` / `--type-border-control` / `--type-border-pane` | カード・ヘッダーの枠、ボタンの枠、作業欄の仕切り |
| 影 | `--type-shadow-raised` / `--type-shadow-control` / `--type-shadow-pane` / `--type-shadow-raised-hover` / `--type-shadow-raised-active` / `--type-shadow-control-hover` / `--type-shadow-control-active` | カードの影、ボタンの影、作業欄の影（付けない）、ホバーと押下で 1px ずつ縮めた影 |
| 角丸 | `--type-radius-card` / `--type-radius-control` / `--type-radius-label` | カード、操作部品、ラベル |
| 書体 | `--type-font-heading` / `--type-font-hero` | 見出し（H2〜H4）、入口の大きいタイトル |
| フッター | `--type-footer-background` / `--type-footer-border` | フッターの背景と上端の線 |
| 本文の文字ロール | `--typography-body-default-*` / `--typography-body-small-*` | 3タイプとも持つ。メディアは案Aの値、ポートフォリオと作業ツールは theme の既定と同じ値 |
| メディアの行長・段落 | `--media-body-measure` / `--media-paragraph-gap` | メディア本文の1行の上限と段落間余白。行長は利用側で em のフォールバックを先に書く |

### 文字ロール（`typography.*`）

| ロール | 用途の目安 |
|---|---|
| `display-hero` | ポートフォリオのメインのキャッチコピー（明朝） |
| `display-service` | サービス・メディア名の大きいタイトル（ゴシック、PC）。サイズは `font.size.48` |
| `display-service-mobile` | SP のサービス・メディア名の大きいタイトル（ゴシック）。サイズは `font.size.30` |
| `display-contact` | Contact の大きな欧文 |
| `display-numeral` | Hero の大きな数字 |
| `heading-chapter` | 章タイトル |
| `heading-subsection` | 章の中の小見出し |
| `heading-list` | リストの見出し |
| `heading-case` | 事例タイトル |
| `heading-faq` | FAQ の質問 |
| `lead-chapter` | 章のリード文 |
| `body-default` | 本文。メディア型では type のトークンで上書きする |
| `body-small` | 小さい本文・説明。メディア型では type のトークンで上書きする |
| `label-button` | ボタンの文字 |
| `nav-link` | ナビのリンク |
| `label-mono` | 等幅のラベル・番号 |
| `label-mono-strong` | 等幅のラベル（強調） |

## 6. 確定しているもの／まだ無いもの（利用範囲の線引き）

AI が未確定の要素をその場で補完して崩れるのを防ぐため、現在の整備範囲をカテゴリ別に明示する。

| カテゴリ | 確定しているもの | まだ無いもの（勝手に作らない） |
|---|---|---|
| トークン | `core`（余白・文字サイズ・ウェイト・行間・字間・角丸段階・硬い影・線・ドット柄・モーション・サイズ）、`theme: portfolio`（色・書体・文字ロール・用途別角丸）、`type: media / portfolio / tool`（枠線・影・角丸・書体・フッター。メディア型は本文の文字ロール上書きと行長・段落間余白も含む） | `portfolio` 以外のテーマ（`solalu`、データ可視化・汎用アプリ用テーマなど）、データ可視化用の複数系列カラー・状態色スケール |
| 部品（コンポーネント） | 新ブランド方向性の部品集はこれから作る（旧 H-8 の部品集は記録として残す）。旧基準の部品として、Figma「Ogino Design System」上のポートフォリオ基準部品（Button、TextLink、Tag、ChapterLabel、ChapterHeading、NavItem、HeaderNav、StatCounter、SkillBar、WorkCard、FaqAccordion、Footer、CtaFooter） | **コード上の確定済み部品はすべて未実装**。データ操作・表示系の部品（タブ、検索・絞り込み入力、チェックボックス、ページネーション、折りたたみ詳細、ツールチップ、ローディング／空状態／エラー表示など） |
| レイアウトとブレークポイント | カンプ由来の参考画面幅・左右余白・最大幅トークン。カード一覧の間隔と列（モバイルは1列・縦 `--space-12`、中間の列数は暫定案として2列・縦横 `--space-16`、デスクトップは縦横 `--space-16`。デスクトップの列数は、掲載内容やレイアウトにより適宜検討する。列数を変える場合は、事前に確認する。切り替えは 744px 以下 / 745〜1,024px / 1,025px 以上） | 正式なブレークポイント定義、ダッシュボード・マルチカラム用のグリッド仕様、カード一覧以外の狭い画面（タブレット・スマホ）での列の畳み方・横スクロール・折り返しの共通ルール |
| グラフ・表・図のパネル | （なし） | 棒グラフ、円・ドーナツグラフ、折れ線グラフ、比較表、データテーブル、凡例、出典・注記ブロック、図版パネルの仕様全般 |

- 「まだ無いもの」が必要になった場合は、2章のルールどおり**実装前にデザインを起こしてオーナーの確認を取る**。

## 7. コンポーネント一覧（登録枠）

- **コード上の確定済みコンポーネントは、まだない。** 設計判断・レビューはオーナーが担当し、実装と PR 作成は AI が進める。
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

- [ ] Amber の使い方（4章）と承認済みの例外（3か所と、タイトルの装飾記号）を守っている
- [ ] 装飾記号は、ヒーローの大きいタイトルと作業ツールの上部バーだけに付け、`aria-hidden="true"` を付けている
- [ ] 明朝はポートフォリオのメインのキャッチコピーだけに使っている
- [ ] 「+」罫線を使っていない
- [ ] フォーカスリングの色・太さ・隙間（4章）を守っている
- [ ] 角丸・枠線・影は、core の段階とタイプのトークン（`type.radius.*` / `type.border.*` / `type.shadow.*`）だけを使い、ぼかした影を足していない
- [ ] タイプに合う `data-product-type` を付け、枠線・影・角丸をタイプの変数で書いている
- [ ] `docs/ai-review-criteria.md` のチェックリスト（デザイン、ライティング、CSS、HTML、JavaScript）をすべて確認した
- [ ] 「まだ無いもの」（6章）に該当する部品・レイアウト・グラフ・表を、オーナー確認なしで自作していない
- [ ] ドット柄・入口ラベル・線画イラスト・装飾記号は入口と見せ場に集め、本文や操作の部分は白い背景で飾らず読ませ・使わせている（ポートフォリオのドット柄は最初の画面だけ、作業ツールの飾りは上部バー・ボタン・選択中の表示だけ）。フッターはタイプの指定（ポートフォリオは Slate、メディアと作業ツールは白地に濃紺の上線）に合っている。章番号・英語ラベル・図番号は意味があるときだけ付けている
- [ ] 共有スキル `ai-slop` の仕上げチェックと日本語コピーの語彙点検を通した
- [ ] ルールで禁止した表現が、部品の選択肢（variant）やスタイルの候補に残ったままになっていない
- [ ] SP（390px 基準、375px でも確認）で、実際の画面幅にして使いやすさを確かめた
- [ ] SP 版が PC 版の幅を縮めただけになっていない

### コマンド

- リポジトリでは `npm run check` を実行する（トークン生成、Stylelint、型検査、値の一致とルールの検査をまとめて行う）。
- Stylelint で機械検査できない項目（ネスト記法、`scroll()` / `view()`、HTML、デザイン）は、上のチェックリストで人がレビューする。
