import type { Meta, StoryObj } from "@storybook/react-vite";
import { DisplayTitle, Heading } from "../../src/components/heading/Heading";
import "./preview.css";

const meta = {
  title: "コンポーネント/Heading",
  component: Heading,
  tags: ["autodocs"],
  args: { level: 1, children: "制作実績と設計の考え方" },
} satisfies Meta<typeof Heading>;

export default meta;
type Story = StoryObj<typeof meta>;

function HeadingBoard() {
  return (
    <div className="ods-preview">
      <div className="ods-preview-section">
        <DisplayTitle kind="portfolio">
          設計と実装のあいだを、
          <br />
          仕組みで整える。
        </DisplayTitle>
        <DisplayTitle kind="service">CSS・HTML Tips</DisplayTitle>
      </div>
      <div className="ods-preview-section">
        <Heading level={1}>制作実績と設計の考え方</Heading>
        <Heading level={2}>設計から実装までの一貫した仕組み</Heading>
        <Heading level={3}>トークン設計と Figma 変数の同期</Heading>
        <Heading level={4}>状態別のフォーカス表示ルール</Heading>
      </div>
    </div>
  );
}

export const Default: Story = {
  name: "一覧",
  render: () => <HeadingBoard />,
};

export const Sp390: Story = {
  name: "SP 390px",
  globals: { viewport: { value: "sp390", isRotated: false } },
  render: () => <HeadingBoard />,
};
