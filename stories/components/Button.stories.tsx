import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../../src/components/button/Button";
import "./preview.css";

const meta = {
  title: "コンポーネント/Button",
  component: Button,
  tags: ["autodocs"],
  args: {
    variant: "primary",
    width: "auto",
    children: "詳細を見る",
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  name: "Primary",
};

export const Secondary: Story = {
  name: "Secondary",
  args: {
    variant: "secondary",
    children: "一覧へ戻る",
  },
};

export const AsLink: Story = {
  name: "リンク",
  args: {
    href: "#details",
    children: "詳しく見る",
  },
};

export const Disabled: Story = {
  name: "無効",
  args: {
    disabled: true,
  },
};

export const DisabledLink: Story = {
  name: "無効なリンク",
  args: {
    href: "#details",
    disabled: true,
    children: "詳しく見る",
  },
};

const states = [
  { id: "default", label: "通常", className: undefined, disabled: false },
  { id: "hover", label: "ホバー", className: "ods-button--state-hover", disabled: false },
  { id: "focus", label: "フォーカス", className: "ods-button--state-focus", disabled: false },
  { id: "active", label: "押下", className: "ods-button--state-active", disabled: false },
  { id: "disabled", label: "無効", className: undefined, disabled: true },
] as const;

function StateMatrix({ variant, label }: { variant: "primary" | "secondary"; label: string }) {
  return (
    <section className="ods-preview-section">
      <h2 className="ods-preview-title">{label}</h2>
      <div className="ods-preview-row">
        {states.map((state) => (
          <div key={state.id} className="ods-preview-item">
            <span className="ods-preview-label">{state.label}</span>
            <Button variant={variant} className={state.className} disabled={state.disabled}>
              {variant === "primary" ? "詳細を見る" : "一覧へ戻る"}
            </Button>
          </div>
        ))}
      </div>
    </section>
  );
}

export const States: Story = {
  name: "5状態",
  render: () => (
    <div className="ods-preview">
      <StateMatrix variant="primary" label="Primary" />
      <StateMatrix variant="secondary" label="Secondary" />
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
            <StateMatrix variant="primary" label="Primary" />
            <StateMatrix variant="secondary" label="Secondary" />
          </div>
        ))}
      </div>
    </div>
  ),
};

export const FullWidth: Story = {
  name: "SP全幅",
  globals: { viewport: { value: "sp390", isRotated: false } },
  parameters: { layout: "fullscreen" },
  render: () => (
    <div className="ods-preview">
      <div className="ods-preview-sp">
        <div className="ods-preview-stack">
          <Button width="full">詳細を見る</Button>
          <Button variant="secondary" width="full">
            一覧へ戻る
          </Button>
          <Button width="full">お問い合わせ</Button>
        </div>
      </div>
    </div>
  ),
};
