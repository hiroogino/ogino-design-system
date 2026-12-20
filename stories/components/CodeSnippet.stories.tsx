import type { Meta, StoryObj } from "@storybook/react-vite";
import { CodeSnippet } from "../../src/components/code-snippet/CodeSnippet";
import "./preview.css";
import "./proposal-preview.css";

const studioCss = `.card {
  --card-accent: #EDA318;
  background: #fff;
  border: 1.5px solid #1E293B;
  border-radius: 12px;
  padding: 22px;
  box-shadow: 0 3px 0 #1E293B;
}

.card__button {
  background: var(--card-accent);
  border-radius: 8px;
}`;

const tipsCss = `.card-wrap {
  container-type: inline-size;
}

@container (width < 480px) {
  .card { grid-template-columns: 1fr; }
}`;

const tipsHtml = `<article class="card">
  <h2>カードの見出し</h2>
  <p>カードの説明文が入ります。</p>
</article>`;

const meta = {
  title: "コンポーネント/CodeSnippet",
  component: CodeSnippet,
  tags: ["autodocs"],
  args: {
    title: "生成されたCSS",
    code: studioCss,
    language: "css",
  },
} satisfies Meta<typeof CodeSnippet>;

export default meta;
type Story = StoryObj<typeof meta>;

export const StudioDesktop: Story = {
  name: "スタジオ デスクトップ",
  render: () => (
    <div data-product-type="tool" className="ods-preview">
      <div className="ods-preview-frame">
        <CodeSnippet title="生成されたCSS" code={studioCss} language="css" />
      </div>
    </div>
  ),
};

export const StudioCopied: Story = {
  name: "スタジオ コピーしたあと",
  render: () => (
    <div data-product-type="tool" className="ods-preview">
      <CodeSnippet title="生成されたCSS" code={studioCss} language="css" defaultCopied />
    </div>
  ),
};

export const StudioSp390: Story = {
  name: "スタジオ SP 390px",
  globals: { viewport: { value: "sp390", isRotated: false } },
  parameters: { layout: "fullscreen" },
  render: () => (
    <div data-product-type="tool" className="ods-preview-sp">
      <CodeSnippet title="生成されたCSS" code={studioCss} language="css" />
    </div>
  ),
};

export const StudioSp375: Story = {
  name: "スタジオ SP 375px",
  globals: { viewport: { value: "sp375", isRotated: false } },
  parameters: { layout: "fullscreen" },
  render: () => (
    <div data-product-type="tool" className="ods-preview-sp">
      <CodeSnippet title="生成されたCSS" code={studioCss} language="css" />
    </div>
  ),
};

export const TipsCssDesktop: Story = {
  name: "Tips CSS デスクトップ",
  render: () => (
    <div data-product-type="media" className="ods-preview">
      <CodeSnippet title="CSS" titleKind="language" code={tipsCss} language="css" copyAriaLabel="CSSをコピー" />
    </div>
  ),
};

export const TipsHtmlSp390: Story = {
  name: "Tips HTML SP 390px",
  globals: { viewport: { value: "sp390", isRotated: false } },
  parameters: { layout: "fullscreen" },
  render: () => (
    <div data-product-type="media" className="ods-preview-sp">
      <CodeSnippet title="HTML" titleKind="language" code={tipsHtml} language="html" copyAriaLabel="HTMLをコピー" />
    </div>
  ),
};

export const GeneratedHtml: Story = {
  name: "生成されたHTML",
  render: () => (
    <div data-product-type="tool" className="ods-preview">
      <CodeSnippet title="生成されたHTML" code={tipsHtml} language="html" />
    </div>
  ),
};
