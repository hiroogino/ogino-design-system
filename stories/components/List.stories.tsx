import type { Meta, StoryObj } from "@storybook/react-vite";
import { BulletList, DateList, DescriptionList } from "../../src/components/list/List";
import "./preview.css";

const bullets = [
  "トークンの値をそのまま Figma 変数に結びつける",
  "本文エリアは白背景のまま簡素に見せる",
  "フォーカス表示とキーボード操作を省略しない",
];

const descriptions = [
  { term: "対象プロダクト", description: "ポートフォリオ、メディア、作業ツールの3タイプ" },
  { term: "配色ルール", description: "濃紺を主色にし、Amber は塗り・下線・装飾記号のみ" },
];

const dates = [
  { date: "2026-12-19", text: "H-9 ブランド方針のトークンと3タイプ構成を整理" },
  { date: "2026-12-14", text: "CSS 設計とコンポーネント状態の確認一覧を公開" },
];

const meta = {
  title: "コンポーネント/List",
  component: BulletList,
  tags: ["autodocs"],
  args: { items: bullets },
} satisfies Meta<typeof BulletList>;

export default meta;
type Story = StoryObj<typeof meta>;

function ListBoard() {
  return (
    <div className="ods-preview">
      <BulletList items={bullets} />
      <DescriptionList items={descriptions} />
      <DateList items={dates} />
    </div>
  );
}

export const Default: Story = {
  name: "一覧",
  render: () => <ListBoard />,
};

export const Sp390: Story = {
  name: "SP 390px",
  globals: { viewport: { value: "sp390", isRotated: false } },
  render: () => <ListBoard />,
};
