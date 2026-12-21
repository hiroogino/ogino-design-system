import type { Meta, StoryObj } from "@storybook/react-vite";
import { Icon, type IconName } from "../../src/components/icon/Icon";
import "./preview.css";

const icons: Array<{ name: IconName; label: string }> = [
  { name: "menu", label: "メニュー" },
  { name: "close", label: "閉じる" },
  { name: "chevron-down", label: "開閉（閉）" },
  { name: "chevron-up", label: "開閉（開）" },
  { name: "external", label: "外部リンク" },
  { name: "search", label: "検索" },
];

const meta = {
  title: "コンポーネント/Icon",
  component: Icon,
  tags: ["autodocs"],
  args: { name: "search", size: 16 },
} satisfies Meta<typeof Icon>;

export default meta;
type Story = StoryObj<typeof meta>;

function IconBoard() {
  return (
    <div className="ods-preview">
      <div className="ods-preview-section">
        <p className="ods-preview-title">16px（本文・リンク横）</p>
        <div className="ods-preview-row">
          {icons.map((icon) => (
            <div key={`16-${icon.name}`} className="ods-preview-item">
              <span className="ods-preview-label">{icon.label}</span>
              <span className="ods-icon-sample">
                <Icon name={icon.name} size={16} />
                {icon.label}
              </span>
            </div>
          ))}
        </div>
      </div>
      <div className="ods-preview-section">
        <p className="ods-preview-title">20px（ボタン・ヘッダー内）</p>
        <div className="ods-preview-row">
          {icons.map((icon) => (
            <div key={`20-${icon.name}`} className="ods-preview-item">
              <span className="ods-preview-label">{icon.label}</span>
              <span className="ods-icon-sample ods-icon-sample--button">
                <Icon name={icon.name} size={20} />
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export const Default: Story = {
  name: "一覧",
  render: () => <IconBoard />,
};

export const Sp390: Story = {
  name: "SP 390px",
  globals: { viewport: { value: "sp390", isRotated: false } },
  render: () => <IconBoard />,
};
