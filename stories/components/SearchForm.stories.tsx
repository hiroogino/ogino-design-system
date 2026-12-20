import type { Meta, StoryObj } from "@storybook/react-vite";
import { SearchForm } from "../../src/components/search-form/SearchForm";
import "./preview.css";
import "./proposal-preview.css";

const meta = {
  title: "コンポーネント/SearchForm",
  component: SearchForm,
  tags: ["autodocs"],
  args: {
    label: "キーワードで検索",
    placeholder: "例：グリッドレイアウト",
  },
} satisfies Meta<typeof SearchForm>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Desktop: Story = {
  name: "デスクトップ 入力前",
  render: () => (
    <div data-product-type="media" className="ods-preview">
      <div className="ods-preview-frame">
        <SearchForm resultCount={3} />
      </div>
    </div>
  ),
};

export const DesktopResult: Story = {
  name: "デスクトップ 検索したあと",
  render: () => (
    <div data-product-type="media" className="ods-preview">
      <SearchForm defaultValue="グリッドレイアウト" resultQuery="グリッドレイアウト" resultCount={3} />
    </div>
  ),
};

export const Sp390: Story = {
  name: "SP 390px 入力前",
  globals: { viewport: { value: "sp390", isRotated: false } },
  parameters: { layout: "fullscreen" },
  render: () => (
    <div data-product-type="media" className="ods-preview-sp">
      <SearchForm resultCount={3} />
    </div>
  ),
};

export const Sp390Result: Story = {
  name: "SP 390px 検索したあと",
  globals: { viewport: { value: "sp390", isRotated: false } },
  parameters: { layout: "fullscreen" },
  render: () => (
    <div data-product-type="media" className="ods-preview-sp">
      <SearchForm defaultValue="グリッドレイアウト" resultQuery="グリッドレイアウト" resultCount={3} />
    </div>
  ),
};

export const Sp375: Story = {
  name: "SP 375px 入力前",
  globals: { viewport: { value: "sp375", isRotated: false } },
  parameters: { layout: "fullscreen" },
  render: () => (
    <div data-product-type="media" className="ods-preview-sp">
      <SearchForm resultCount={3} />
    </div>
  ),
};

export const Focused: Story = {
  name: "入力欄フォーカス",
  render: () => (
    <div data-product-type="media" className="ods-preview">
      <SearchForm defaultValue="グリッドレイアウト" inputClassName="ods-search__input--state-focus" />
    </div>
  ),
};
