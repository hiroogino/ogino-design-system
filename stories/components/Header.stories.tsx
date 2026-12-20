import type { Meta, StoryObj } from "@storybook/react-vite";
import { Header } from "../../src/components/header/Header";
import "./preview.css";

const mediaItems = [
  { href: "#articles", label: "記事一覧", current: true },
  { href: "#notes", label: "実装メモ" },
  { href: "#guide", label: "構成ガイド" },
  { href: "#about", label: "このサイトについて" },
];

const portfolioItems = [
  { href: "#works", label: "制作実績", current: true },
  { href: "#approach", label: "設計の考え方" },
  { href: "#skills", label: "スキル" },
  { href: "#contact", label: "お問い合わせ" },
];

const meta = {
  title: "コンポーネント/Header",
  component: Header,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
  args: {
    brand: "CSS・HTML Tips",
    brandHref: "#top",
    showBrandIcon: true,
    items: mediaItems,
    action: { href: "#latest", label: "最新記事を読む" },
  },
} satisfies Meta<typeof Header>;

export default meta;
type Story = StoryObj<typeof meta>;

function PageBody({ title, lines }: { title: string; lines: string[] }) {
  return (
    <main className="ods-preview-header-page">
      <h1>{title}</h1>
      {lines.map((line) => (
        <p key={line}>{line}</p>
      ))}
    </main>
  );
}

export const Media: Story = {
  name: "メディア",
  render: (args) => (
    <div data-product-type="media">
      <Header {...args} />
      <PageBody
        title="記事の見本"
        lines={[
          "記事の一覧と実装の要点をまとめています。",
          "ヘッダーのナビから目的のページへ進めます。",
        ]}
      />
    </div>
  ),
};

export const Portfolio: Story = {
  name: "ポートフォリオ",
  render: () => (
    <div data-product-type="portfolio">
      <Header
        brand="荻野 弘之"
        brandHref="#top"
        items={portfolioItems}
        action={{ href: "#contact", label: "お問い合わせ" }}
      />
      <PageBody
        title="制作の見本"
        lines={[
          "制作実績と設計の考え方をまとめています。",
          "ヘッダーのナビから各ページへ進めます。",
        ]}
      />
    </div>
  ),
};

export const MediaSp390Closed: Story = {
  name: "メディア SP 390px 閉じた状態",
  globals: { viewport: { value: "sp390", isRotated: false } },
  render: (args) => (
    <div data-product-type="media">
      <Header {...args} />
      <PageBody
        title="記事の見本"
        lines={[
          "記事の一覧と実装の要点をまとめています。",
          "メニューを開くと、背面を幕で覆います。",
        ]}
      />
    </div>
  ),
};

export const MediaSp390Open: Story = {
  name: "メディア SP 390px 開いた状態",
  globals: { viewport: { value: "sp390", isRotated: false } },
  args: { defaultOpen: true },
  render: (args) => (
    <div data-product-type="media">
      <Header {...args} defaultOpen />
      <PageBody
        title="記事の見本"
        lines={[
          "記事の一覧と実装の要点をまとめています。",
          "メニューを開くと、背面を幕で覆います。",
        ]}
      />
    </div>
  ),
};

export const MediaSp375Closed: Story = {
  name: "メディア SP 375px 閉じた状態",
  globals: { viewport: { value: "sp375", isRotated: false } },
  render: (args) => (
    <div data-product-type="media">
      <Header {...args} />
      <PageBody
        title="記事の見本"
        lines={[
          "記事の一覧と実装の要点をまとめています。",
          "375px では左右の余白を16pxにします。",
        ]}
      />
    </div>
  ),
};

export const MediaSp375Open: Story = {
  name: "メディア SP 375px 開いた状態",
  globals: { viewport: { value: "sp375", isRotated: false } },
  render: (args) => (
    <div data-product-type="media">
      <Header {...args} defaultOpen />
      <PageBody
        title="記事の見本"
        lines={[
          "記事の一覧と実装の要点をまとめています。",
          "375px では左右の余白を16pxにします。",
        ]}
      />
    </div>
  ),
};

export const PortfolioSp390Closed: Story = {
  name: "ポートフォリオ SP 390px 閉じた状態",
  globals: { viewport: { value: "sp390", isRotated: false } },
  render: () => (
    <div data-product-type="portfolio">
      <Header
        brand="荻野 弘之"
        brandHref="#top"
        items={portfolioItems}
        action={{ href: "#contact", label: "お問い合わせ" }}
      />
      <PageBody
        title="制作の見本"
        lines={[
          "制作実績と設計の考え方をまとめています。",
          "メニューを開くと、背面を幕で覆います。",
        ]}
      />
    </div>
  ),
};

export const PortfolioSp390Open: Story = {
  name: "ポートフォリオ SP 390px 開いた状態",
  globals: { viewport: { value: "sp390", isRotated: false } },
  render: () => (
    <div data-product-type="portfolio">
      <Header
        brand="荻野 弘之"
        brandHref="#top"
        items={portfolioItems}
        action={{ href: "#contact", label: "お問い合わせ" }}
        defaultOpen
      />
      <PageBody
        title="制作の見本"
        lines={[
          "制作実績と設計の考え方をまとめています。",
          "メニューを開くと、背面を幕で覆います。",
        ]}
      />
    </div>
  ),
};

export const PortfolioSp375Closed: Story = {
  name: "ポートフォリオ SP 375px 閉じた状態",
  globals: { viewport: { value: "sp375", isRotated: false } },
  render: () => (
    <div data-product-type="portfolio">
      <Header
        brand="荻野 弘之"
        brandHref="#top"
        items={portfolioItems}
        action={{ href: "#contact", label: "お問い合わせ" }}
      />
      <PageBody
        title="制作の見本"
        lines={[
          "制作実績と設計の考え方をまとめています。",
          "375px では左右の余白を16pxにします。",
        ]}
      />
    </div>
  ),
};

export const PortfolioSp375Open: Story = {
  name: "ポートフォリオ SP 375px 開いた状態",
  globals: { viewport: { value: "sp375", isRotated: false } },
  render: () => (
    <div data-product-type="portfolio">
      <Header
        brand="荻野 弘之"
        brandHref="#top"
        items={portfolioItems}
        action={{ href: "#contact", label: "お問い合わせ" }}
        defaultOpen
      />
      <PageBody
        title="制作の見本"
        lines={[
          "制作実績と設計の考え方をまとめています。",
          "375px では左右の余白を16pxにします。",
        ]}
      />
    </div>
  ),
};
