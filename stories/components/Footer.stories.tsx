import type { Meta, StoryObj } from "@storybook/react-vite";
import { Footer } from "../../src/components/footer/Footer";
import "./preview.css";

const portfolio = {
  name: "荻野 弘之 — UIエンジニア",
  description: "設計と実装のあいだを、仕組みで整える。",
  links: [
    { href: "#works", label: "制作実績" },
    { href: "#approach", label: "設計の考え方" },
    { href: "#contact", label: "お問い合わせ" },
  ],
  copyright: "© 2026 Hiroyuki Ogino",
};

const media = {
  name: "CSS・HTML Tips",
  description: "Webコーダー・フロントエンド向け実装ガイド（仮）",
  links: [
    { href: "#articles", label: "記事一覧" },
    { href: "#categories", label: "カテゴリー一覧" },
    { href: "#policy", label: "運営方針" },
  ],
  copyright: "© 2026 Hiroyuki Ogino",
};

const tool = {
  name: "CSSデザインスタジオ",
  description: "色・角丸・余白などを調整してCSSを書き出せるツール（仮）",
  links: [
    { href: "#howto", label: "使い方" },
    { href: "#history", label: "更新履歴" },
    { href: "#terms", label: "利用規約" },
  ],
  copyright: "© 2026 Hiroyuki Ogino",
};

const meta = {
  title: "コンポーネント/Footer",
  component: Footer,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
  args: media,
} satisfies Meta<typeof Footer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Portfolio: Story = {
  name: "ポートフォリオ",
  render: () => (
    <div data-product-type="portfolio">
      <Footer {...portfolio} />
    </div>
  ),
};

export const Media: Story = {
  name: "メディア",
  render: () => (
    <div data-product-type="media">
      <Footer {...media} />
    </div>
  ),
};

export const Tool: Story = {
  name: "作業ツール",
  render: () => (
    <div data-product-type="tool">
      <Footer {...tool} />
    </div>
  ),
};

export const PortfolioSp390: Story = {
  name: "ポートフォリオ SP 390px",
  globals: { viewport: { value: "sp390", isRotated: false } },
  render: () => (
    <div data-product-type="portfolio">
      <Footer {...portfolio} />
    </div>
  ),
};

export const MediaSp390: Story = {
  name: "メディア SP 390px",
  globals: { viewport: { value: "sp390", isRotated: false } },
  render: () => (
    <div data-product-type="media">
      <Footer {...media} />
    </div>
  ),
};

export const ToolSp390: Story = {
  name: "作業ツール SP 390px",
  globals: { viewport: { value: "sp390", isRotated: false } },
  render: () => (
    <div data-product-type="tool">
      <Footer {...tool} />
    </div>
  ),
};

export const PortfolioSp375: Story = {
  name: "ポートフォリオ SP 375px",
  globals: { viewport: { value: "sp375", isRotated: false } },
  render: () => (
    <div data-product-type="portfolio">
      <Footer {...portfolio} />
    </div>
  ),
};

export const MediaSp375: Story = {
  name: "メディア SP 375px",
  globals: { viewport: { value: "sp375", isRotated: false } },
  render: () => (
    <div data-product-type="media">
      <Footer {...media} />
    </div>
  ),
};

export const ToolSp375: Story = {
  name: "作業ツール SP 375px",
  globals: { viewport: { value: "sp375", isRotated: false } },
  render: () => (
    <div data-product-type="tool">
      <Footer {...tool} />
    </div>
  ),
};
