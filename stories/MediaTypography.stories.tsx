import type { Meta, StoryObj } from "@storybook/react-vite";
import { themeValues, typeValues } from "../build/ts/tokens";
import "./media-typography.css";

const mediaBody = typeValues.media.typography["body-default"];
const mediaSmall = typeValues.media.typography["body-small"];
const portfolioBody = themeValues.portfolio.typography["body-default"];
const portfolioSmall = themeValues.portfolio.typography["body-small"];

const articleParagraphs = [
  "AI Practice は、国内外の実践事例と一次情報から、生成AIを仕事や事業の進め方にどう組み込むかを読み解く週刊リサーチメディアです。毎週日曜に更新します。",
  "どの工程をAIに任せ、どこで人が判断し、何を測れば導入の効果が分かるかを具体的に伝えることを重視しています。宣伝目的の投稿、情報商材や有料講座への誘導が中心のもの、根拠のない煽り、出典が確認できない情報は掲載しません。",
  "事例の根拠と編集部の仮説を明確に分けるため、すべての記事に「情報源の種類」と「検証状況」を明記します。推測を含む提案には「活用仮説」と表記します。",
  "記事の選定、内容の確認、編集、公開の最終責任はすべて運営者が負います。機械チェックや確認が完了しない週は、無理に公開せず保留します。",
];

const usageCss = `[data-product-type="media"] .article-body {
  max-inline-size: 38em; /* ic 非対応ブラウザー向け */
  max-inline-size: var(--media-body-measure); /* 38ic */
  font-family: var(--typography-body-default-font-family);
  font-size: var(--typography-body-default-font-size);
  font-weight: var(--typography-body-default-font-weight);
  line-height: var(--typography-body-default-line-height);
  word-break: normal;
  overflow-wrap: anywhere;
}

[data-product-type="media"] .article-body p + p {
  margin-block-start: var(--media-paragraph-gap);
}

[data-product-type="media"] .article-note {
  font-family: var(--typography-body-small-font-family);
  font-size: var(--typography-body-small-font-size);
  font-weight: var(--typography-body-small-font-weight);
  line-height: var(--typography-body-small-line-height);
}`;

function ArticleCopy() {
  return (
    <>
      <div className="ods-media-typo-body">
        {articleParagraphs.map((text) => (
          <p key={text}>{text}</p>
        ))}
      </div>
      <p className="ods-media-typo-small">
        補足: 本文は body-default、注記やキャプションは body-small を使います。折り返しは word-break: normal と overflow-wrap: anywhere です。
      </p>
    </>
  );
}

function MediaTypographyBoard() {
  return (
    <div className="ods-media-typo">
      <p className="ods-media-typo-lead">
        2026-12-23 に承認したメディア向け本文タイポグラフィ（案A）です。対象は
        data-product-type=&quot;media&quot; だけで、ポートフォリオ型の本文サイズと行間は変えません。
      </p>
      <div className="ods-media-typo-compare">
        <article className="ods-media-typo-panel" data-product-type="media">
          <p className="ods-media-typo-kicker">media</p>
          <h2 className="ods-media-typo-heading">編集方針と目的</h2>
          <p className="ods-media-typo-meta">
            本文 {mediaBody.fontSize} / 行間 {mediaBody.lineHeight} ／ 補足 {mediaSmall.fontSize} / 行間{" "}
            {mediaSmall.lineHeight} ／ 行長 {typeValues.media.media.body.measure}（38em フォールバック）／ 段落間{" "}
            {typeValues.media.media.paragraph.gap}
          </p>
          <ArticleCopy />
        </article>
        <article className="ods-media-typo-panel" data-product-type="portfolio">
          <p className="ods-media-typo-kicker">portfolio</p>
          <h2 className="ods-media-typo-heading">編集方針と目的</h2>
          <p className="ods-media-typo-meta">
            本文 {portfolioBody.fontSize} / 行間 {portfolioBody.lineHeight} ／ 補足 {portfolioSmall.fontSize} / 行間{" "}
            {portfolioSmall.lineHeight} ／ 行長と段落間は theme の既定のまま
          </p>
          <ArticleCopy />
        </article>
      </div>
      <p className="ods-media-typo-usage">
        利用例。`--media-body-measure` は 38ic です。ic に対応しないブラウザーでは、先に書いた 38em が残ります。
      </p>
      <pre className="ods-media-typo-code">{usageCss}</pre>
    </div>
  );
}

const meta = {
  title: "トークン/メディア本文",
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "メディア型の本文（body-default / body-small）、1行の上限（--media-body-measure）、段落間余白（--media-paragraph-gap）を、ポートフォリオ型と並べて確認します。",
      },
    },
  },
  // 比較のため html は portfolio にし、メディア欄だけ data-product-type="media" で上書きする
  globals: { productType: "portfolio" },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Compare: Story = {
  name: "メディアとポートフォリオの対比",
  globals: { viewport: { value: "pc1440", isRotated: false }, productType: "portfolio" },
  render: () => <MediaTypographyBoard />,
};

export const Pc1440: Story = {
  name: "PC 1440px",
  globals: { viewport: { value: "pc1440", isRotated: false }, productType: "portfolio" },
  render: () => <MediaTypographyBoard />,
};

export const Sp390: Story = {
  name: "SP 390px",
  globals: { viewport: { value: "sp390", isRotated: false }, productType: "portfolio" },
  render: () => <MediaTypographyBoard />,
};
