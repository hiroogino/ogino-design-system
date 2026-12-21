import type { Meta, StoryObj } from "@storybook/react-vite";
import { TextLink } from "../../src/components/link/TextLink";
import "./preview.css";

const meta = {
  title: "コンポーネント/Link",
  component: TextLink,
  tags: ["autodocs"],
  args: { href: "#detail", children: "詳しい解説を読む" },
} satisfies Meta<typeof TextLink>;

export default meta;
type Story = StoryObj<typeof meta>;

const states = [
  { id: "default", label: "通常", className: undefined, disabled: false },
  { id: "hover", label: "ホバー", className: "ods-link--state-hover", disabled: false },
  { id: "focus", label: "フォーカス", className: "ods-link--state-focus", disabled: false },
  { id: "active", label: "押下", className: "ods-link--state-active", disabled: false },
  { id: "disabled", label: "無効", className: "ods-link--state-disabled", disabled: true },
] as const;

function LinkStates({ inverse = false }: { inverse?: boolean }) {
  return (
    <div className={inverse ? "ods-preview-link-inverse" : "ods-preview"}>
      <div className="ods-preview-row">
        {states.map((state) => (
          <div key={state.id} className="ods-preview-item">
            <span className="ods-preview-label">{state.label}</span>
            <TextLink
              href="#detail"
              inverse={inverse}
              disabled={state.disabled}
              className={state.className}
            >
              詳しい解説を読む
            </TextLink>
          </div>
        ))}
      </div>
    </div>
  );
}

export const Default: Story = {
  name: "白背景",
  render: () => <LinkStates />,
};

export const Inverse: Story = {
  name: "Slate背景",
  render: () => <LinkStates inverse />,
};

export const Sp390: Story = {
  name: "SP 390px",
  globals: { viewport: { value: "sp390", isRotated: false } },
  render: () => (
    <div className="ods-preview">
      <LinkStates />
      <LinkStates inverse />
    </div>
  ),
};
