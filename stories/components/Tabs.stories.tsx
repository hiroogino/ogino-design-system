import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge } from "../../src/components/badge/Badge";
import { Button } from "../../src/components/button/Button";
import { CodeSnippet } from "../../src/components/code-snippet/CodeSnippet";
import { SegmentedControl, Tabs } from "../../src/components/tabs/Tabs";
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

const studioHtml = `<article class="card">
  <h2>カードの見出し</h2>
  <p>カードの説明文が入ります。</p>
</article>`;

function PreviewCard({ sp = false }: { sp?: boolean }) {
  return (
    <div className={sp ? "ods-preview-pane__card ods-preview-pane__card--sp" : "ods-preview-pane__card"}>
      <Badge>CSSレイアウト</Badge>
      <p className="ods-preview-pane__card-title">カードの見出し</p>
      <p className="ods-preview-pane__card-text">
        調整した<span className="ods-preview-nowrap">色・角丸・余白・影</span>
        が、このカードにすぐ反映されます。
      </p>
      <Button href="#details">詳しく見る</Button>
    </div>
  );
}

function PreviewPane({ device = "pc" }: { device?: "pc" | "sp" }) {
  return (
    <div className="ods-preview-pane">
      <div className="ods-preview-pane__head">
        <p className="ods-preview-pane__title">プレビュー：カード</p>
        <SegmentedControl
          label="プレビューの幅"
          defaultValue={device}
          options={[
            { id: "pc", label: "PC" },
            { id: "sp", label: "スマホ" },
          ]}
        />
      </div>
      <div className="ods-preview-pane__stage">
        <PreviewCard sp={device === "sp"} />
      </div>
    </div>
  );
}

const contentItems = [
  {
    id: "html",
    label: "HTML",
    panel: <CodeSnippet title="生成されたHTML" code={studioHtml} language="html" />,
  },
  {
    id: "css",
    label: "CSS",
    panel: <CodeSnippet title="生成されたCSS" code={studioCss} language="css" />,
  },
  {
    id: "preview",
    label: "表示結果",
    panel: (
      <div className="ods-preview-pane__stage">
        <PreviewCard />
      </div>
    ),
  },
];

const meta = {
  title: "コンポーネント/Tabs",
  component: Tabs,
  tags: ["autodocs"],
  args: {
    label: "表示する内容",
    items: contentItems,
    defaultValue: "css",
  },
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const PreviewSwitchDesktop: Story = {
  name: "PCとスマホ デスクトップ",
  render: () => (
    <div data-product-type="tool" className="ods-preview">
      <PreviewPane />
    </div>
  ),
};

export const PreviewSwitchSp390: Story = {
  name: "PCとスマホ SP 390px",
  globals: { viewport: { value: "sp390", isRotated: false } },
  parameters: { layout: "fullscreen" },
  render: () => (
    <div data-product-type="tool" className="ods-preview-sp">
      <PreviewPane device="sp" />
    </div>
  ),
};

export const NavDesktop: Story = {
  name: "上部タブ デスクトップ",
  render: () => (
    <div data-product-type="tool" className="ods-preview">
      <Tabs variant="nav" label="表示する内容" defaultValue="css" items={contentItems} />
    </div>
  ),
};

export const NavSp390: Story = {
  name: "上部タブ SP 390px",
  globals: { viewport: { value: "sp390", isRotated: false } },
  parameters: { layout: "fullscreen" },
  render: () => (
    <div data-product-type="tool" className="ods-preview-sp">
      <Tabs
        variant="nav"
        label="表示する内容"
        defaultValue="preview"
        items={contentItems.map((item) =>
          item.id === "preview"
            ? {
                ...item,
                panel: (
                  <div className="ods-preview-pane__stage">
                    <PreviewCard sp />
                  </div>
                ),
              }
            : item,
        )}
      />
    </div>
  ),
};

export const SegmentDesktop: Story = {
  name: "PCスマホ形 デスクトップ",
  render: () => (
    <div data-product-type="tool" className="ods-preview">
      <Tabs variant="segment" label="表示する内容" defaultValue="html" items={contentItems} />
    </div>
  ),
};

export const SegmentSp390: Story = {
  name: "PCスマホ形 SP 390px",
  globals: { viewport: { value: "sp390", isRotated: false } },
  parameters: { layout: "fullscreen" },
  render: () => (
    <div data-product-type="tool" className="ods-preview-sp">
      <Tabs variant="segment" label="表示する内容" defaultValue="css" items={contentItems} />
    </div>
  ),
};

export const NavSp375: Story = {
  name: "上部タブ SP 375px",
  globals: { viewport: { value: "sp375", isRotated: false } },
  parameters: { layout: "fullscreen" },
  render: () => (
    <div data-product-type="tool" className="ods-preview-sp">
      <Tabs variant="nav" label="表示する内容" defaultValue="css" items={contentItems} />
    </div>
  ),
};

export const SegmentSp375: Story = {
  name: "PCスマホ形 SP 375px",
  globals: { viewport: { value: "sp375", isRotated: false } },
  parameters: { layout: "fullscreen" },
  render: () => (
    <div data-product-type="tool" className="ods-preview-sp">
      <Tabs variant="segment" label="表示する内容" defaultValue="html" items={contentItems} />
    </div>
  ),
};

export const States: Story = {
  name: "状態",
  render: () => (
    <div data-product-type="tool" className="ods-preview">
      <section className="ods-preview-section">
        <h2 className="ods-preview-title">上部タブの形の状態</h2>
        <div className="ods-preview-state-row">
          <div className="ods-preview-item">
            <span className="ods-preview-label">通常</span>
            <div className="ods-navtabs">
              <button className="ods-navtab" type="button" aria-selected="false">
                HTML
              </button>
            </div>
          </div>
          <div className="ods-preview-item">
            <span className="ods-preview-label">ホバー</span>
            <div className="ods-navtabs">
              <button className="ods-navtab ods-navtab--state-hover" type="button" aria-selected="false">
                HTML
              </button>
            </div>
          </div>
          <div className="ods-preview-item">
            <span className="ods-preview-label">フォーカス</span>
            <div className="ods-navtabs">
              <button className="ods-navtab ods-navtab--state-focus" type="button" aria-selected="false">
                HTML
              </button>
            </div>
          </div>
          <div className="ods-preview-item">
            <span className="ods-preview-label">選択中</span>
            <div className="ods-navtabs">
              <button className="ods-navtab" type="button" aria-selected="true">
                HTML
              </button>
            </div>
          </div>
        </div>
      </section>
      <section className="ods-preview-section">
        <h2 className="ods-preview-title">「PC」「スマホ」の形の状態</h2>
        <div className="ods-preview-state-row">
          <div className="ods-preview-item">
            <span className="ods-preview-label">通常</span>
            <SegmentedControl
              label="通常"
              defaultValue="pc"
              options={[
                { id: "pc", label: "PC" },
                { id: "sp", label: "スマホ" },
              ]}
            />
          </div>
          <div className="ods-preview-item">
            <span className="ods-preview-label">ホバー</span>
            <div className="ods-seg" role="group" aria-label="ホバー">
              <button className="ods-seg__item" type="button" aria-pressed="false">
                PC
              </button>
              <button className="ods-seg__item ods-seg__item--state-hover" type="button" aria-pressed="false">
                スマホ
              </button>
            </div>
          </div>
          <div className="ods-preview-item">
            <span className="ods-preview-label">フォーカス</span>
            <div className="ods-seg" role="group" aria-label="フォーカス">
              <button className="ods-seg__item" type="button" aria-pressed="true">
                PC
              </button>
              <button className="ods-seg__item ods-seg__item--state-focus" type="button" aria-pressed="false">
                スマホ
              </button>
            </div>
          </div>
          <div className="ods-preview-item">
            <span className="ods-preview-label">選択中のフォーカス</span>
            <div className="ods-seg" role="group" aria-label="選択中のフォーカス">
              <button className="ods-seg__item ods-seg__item--state-focus" type="button" aria-pressed="true">
                PC
              </button>
              <button className="ods-seg__item" type="button" aria-pressed="false">
                スマホ
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  ),
};
