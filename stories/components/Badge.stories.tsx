import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge } from "../../src/components/badge/Badge";
import "./preview.css";

const meta = {
  title: "コンポーネント/Badge",
  component: Badge,
  tags: ["autodocs"],
  args: {
    variant: "label",
    children: "サンプルタグ",
  },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Label: Story = {
  name: "通常ラベル",
};

export const Entry: Story = {
  name: "入口ラベル",
  args: {
    variant: "entry",
    children: "毎日更新",
  },
};

export const Beta: Story = {
  name: "ベータ版",
  args: {
    variant: "beta",
    children: "ベータ版",
  },
};

export const Example: Story = {
  name: "コード例",
  args: {
    variant: "example",
    children: "例",
  },
};

export const Variants: Story = {
  name: "4種類",
  render: () => (
    <div className="ods-preview">
      <div className="ods-preview-row">
        <div className="ods-preview-item">
          <span className="ods-preview-label">通常ラベル</span>
          <Badge>サンプルタグ</Badge>
        </div>
        <div className="ods-preview-item">
          <span className="ods-preview-label">入口ラベル</span>
          <Badge variant="entry">毎日更新</Badge>
        </div>
        <div className="ods-preview-item">
          <span className="ods-preview-label">ベータ版</span>
          <Badge variant="beta">ベータ版</Badge>
        </div>
        <div className="ods-preview-item">
          <span className="ods-preview-label">コード例</span>
          <Badge variant="example">例</Badge>
        </div>
      </div>
    </div>
  ),
};

const types = [
  { id: "media", label: "media" },
  { id: "portfolio", label: "portfolio" },
  { id: "tool", label: "tool" },
] as const;

export const ProductTypes: Story = {
  name: "3タイプ比較",
  render: () => (
    <div className="ods-preview">
      <div className="ods-preview-types">
        {types.map((type) => (
          <div key={type.id} className="ods-preview-type" data-product-type={type.id}>
            <p className="ods-preview-title">{type.label}</p>
            <div className="ods-preview-stack">
              <Badge>サンプルタグ</Badge>
              <Badge variant="entry">毎日更新</Badge>
              <Badge variant="beta">ベータ版</Badge>
              <Badge variant="example">例</Badge>
            </div>
          </div>
        ))}
      </div>
    </div>
  ),
};
