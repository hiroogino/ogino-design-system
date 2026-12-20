import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../../src/components/button/Button";
import { Hero } from "../../src/components/hero/Hero";
import "./preview.css";

const meta = {
  title: "コンポーネント/Hero",
  component: Hero,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
  args: {
    title: "CSS・HTML Tips",
    label: "毎日更新",
    lead: "日々のマークアップやCSS設計で迷いやすいポイントを、実例とコード付きで簡潔に整理しています。",
  },
} satisfies Meta<typeof Hero>;

export default meta;
type Story = StoryObj<typeof meta>;

function MediaActions() {
  return (
    <>
      <Button href="#articles">記事一覧を見る</Button>
      <Button variant="secondary" href="#categories">
        カテゴリから探す
      </Button>
    </>
  );
}

function PortfolioActions() {
  return (
    <>
      <Button href="#works">制作実績を見る</Button>
      <Button variant="secondary" href="#contact">
        お問い合わせ
      </Button>
    </>
  );
}

function CodeNote() {
  return (
    <div className="ods-preview-note">
      <p className="ods-preview-note-kicker">コード例</p>
      <p className="ods-preview-note-code">{`.card { border: 2px solid #1E293B; }`}</p>
      <p className="ods-preview-note-code">box-shadow: 0 3px 0 #1E293B;</p>
    </div>
  );
}

export const Media: Story = {
  name: "メディア",
  render: (args) => (
    <div data-product-type="media">
      <Hero
        {...args}
        title="CSS・HTML Tips"
        label="毎日更新"
        lead="日々のマークアップやCSS設計で迷いやすいポイントを、実例とコード付きで簡潔に整理しています。"
        actions={<MediaActions />}
        note={<CodeNote />}
      />
    </div>
  ),
};

export const Portfolio: Story = {
  name: "ポートフォリオ",
  render: () => (
    <div data-product-type="portfolio">
      <Hero
        title={"設計と実装のあいだを、\n仕組みで整える。"}
        lead="UI設計からデザインシステム、フロントエンド実装までを一貫して整えるポートフォリオです。"
        actions={<PortfolioActions />}
      />
    </div>
  ),
};

export const Tool: Story = {
  name: "作業ツール",
  render: () => (
    <div data-product-type="tool">
      <p className="ods-preview-hero-note">
        作業ツールは、大きいヒーローではなく上部バーを入口にすることが多いです。ヒーローを置く場合も、同じ部品で表示できます。
      </p>
      <Hero
        title="CSSデザインスタジオ"
        lead="書いたスタイルをその場で確かめながら、見た目を整えます。"
        actions={
          <>
            <Button href="#preview">プレビューを見る</Button>
            <Button variant="secondary" href="#help">
              使い方を見る
            </Button>
          </>
        }
      />
    </div>
  ),
};

export const TitleOnly: Story = {
  name: "タイトルのみ",
  render: () => (
    <div data-product-type="media">
      <Hero title="CSS・HTML Tips" />
    </div>
  ),
};

export const ProductTypes: Story = {
  name: "3タイプ比較",
  render: () => (
    <div className="ods-preview">
      <div className="ods-preview-hero-types">
        <div data-product-type="media">
          <p className="ods-preview-title">media</p>
          <Hero
            title="CSS・HTML Tips"
            label="毎日更新"
            lead="日々のマークアップやCSS設計で迷いやすいポイントを、実例とコード付きで簡潔に整理しています。"
            actions={<MediaActions />}
            note={<CodeNote />}
          />
        </div>
        <div data-product-type="portfolio">
          <p className="ods-preview-title">portfolio</p>
          <Hero
            title={"設計と実装のあいだを、\n仕組みで整える。"}
            lead="UI設計からデザインシステム、フロントエンド実装までを一貫して整えるポートフォリオです。"
            actions={<PortfolioActions />}
          />
        </div>
        <div data-product-type="tool">
          <p className="ods-preview-title">tool</p>
          <p className="ods-preview-hero-note">
            作業ツールは上部バーが入口です。ヒーローを置いたときの見え方です。
          </p>
          <Hero title="CSSデザインスタジオ" lead="書いたスタイルをその場で確かめながら、見た目を整えます。" />
        </div>
      </div>
    </div>
  ),
};

export const Mobile: Story = {
  name: "SP",
  globals: { viewport: { value: "sp390", isRotated: false } },
  render: () => (
    <div className="ods-preview">
      <div className="ods-preview-sp ods-preview-sp--hero">
        <div data-product-type="media">
          <Hero
            title="CSS・HTML Tips"
            label="毎日更新"
            lead="日々のマークアップやCSS設計で迷いやすいポイントを、実例とコード付きで簡潔に整理しています。"
            actions={<MediaActions />}
          />
        </div>
      </div>
      <div className="ods-preview-sp ods-preview-sp--hero">
        <div data-product-type="portfolio">
          <Hero
            title={"設計と実装のあいだを、\n仕組みで整える。"}
            lead="UI設計からデザインシステム、フロントエンド実装までを一貫して整えるポートフォリオです。"
            actions={<PortfolioActions />}
          />
        </div>
      </div>
    </div>
  ),
};
