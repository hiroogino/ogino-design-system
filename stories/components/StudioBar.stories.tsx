import type { Meta, StoryObj } from "@storybook/react-vite";
import { StudioBar } from "../../src/components/studio-bar/StudioBar";
import "./preview.css";
import "./proposal-preview.css";

const items = [
  { id: "design", label: "デザイン" },
  { id: "components", label: "コンポーネント" },
  { id: "export", label: "書き出し" },
];

const meta = {
  title: "コンポーネント/StudioBar",
  component: StudioBar,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
  args: {
    brand: "CSSデザインスタジオ",
    items,
    defaultValue: "design",
  },
} satisfies Meta<typeof StudioBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Desktop: Story = {
  name: "デスクトップ",
  render: (args) => (
    <div data-product-type="tool" className="ods-studio-canvas">
      <StudioBar {...args} />
    </div>
  ),
};

export const Sp390Closed: Story = {
  name: "SP 390px 閉じた状態",
  globals: { viewport: { value: "sp390", isRotated: false } },
  render: (args) => (
    <div data-product-type="tool" className="ods-studio-canvas">
      <StudioBar {...args} />
    </div>
  ),
};

export const Sp390Open: Story = {
  name: "SP 390px 開いた状態",
  globals: { viewport: { value: "sp390", isRotated: false } },
  render: (args) => (
    <div data-product-type="tool" className="ods-studio-canvas">
      <StudioBar {...args} defaultOpen />
    </div>
  ),
};

export const Sp375Closed: Story = {
  name: "SP 375px 閉じた状態",
  globals: { viewport: { value: "sp375", isRotated: false } },
  render: (args) => (
    <div data-product-type="tool" className="ods-studio-canvas">
      <StudioBar {...args} />
    </div>
  ),
};

export const Sp375Open: Story = {
  name: "SP 375px 開いた状態",
  globals: { viewport: { value: "sp375", isRotated: false } },
  render: (args) => (
    <div data-product-type="tool" className="ods-studio-canvas">
      <StudioBar {...args} defaultOpen />
    </div>
  ),
};
