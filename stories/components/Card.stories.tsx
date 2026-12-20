import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge } from "../../src/components/badge/Badge";
import { Card } from "../../src/components/card/Card";
import "./preview.css";

const meta = {
  title: "コンポーネント/Card",
  component: Card,
  tags: ["autodocs"],
  args: {
    as: "article",
    children: "カードの中身",
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

function SampleCardBody({
  tag,
  title,
  body,
}: {
  tag: string;
  title: string;
  body: string;
}) {
  return (
    <>
      <Badge>{tag}</Badge>
      <h2 className="ods-card__title">{title}</h2>
      <p className="ods-card__body">{body}</p>
      <p className="ods-card__meta">更新 2026-12-19</p>
    </>
  );
}

export const Default: Story = {
  name: "通常",
  render: () => (
    <Card as="article">
      <SampleCardBody
        tag="CSS"
        title="余白の段階をそろえる"
        body="見出しと本文の間隔を、トークンの段階に合わせて読みやすくします。"
      />
    </Card>
  ),
};

export const AsLink: Story = {
  name: "リンク",
  render: () => (
    <Card href="#article">
      <SampleCardBody
        tag="CSS"
        title="余白の段階をそろえる"
        body="カード全体がリンクになります。詳しく見るときはこのカードを開きます。"
      />
    </Card>
  ),
};

const types = [
  {
    id: "media",
    label: "media",
    tag: "CSS",
    title: "余白の段階をそろえる",
    body: "記事の要点を短いカードにまとめ、一覧から本文へ進めるようにします。",
  },
  {
    id: "portfolio",
    label: "portfolio",
    tag: "UI設計",
    title: "問い合わせ導線の整理",
    body: "画面の目的と操作の順番をそろえ、迷わず次の行動へ進めるようにします。",
  },
  {
    id: "tool",
    label: "tool",
    tag: "作業欄",
    title: "プレビューと編集",
    body: "編集と閲覧の欄は飾りを抑え、作業内容そのものが見えるようにします。",
  },
] as const;

export const ProductTypes: Story = {
  name: "3タイプ比較",
  render: () => (
    <div className="ods-preview">
      <div className="ods-preview-types">
        {types.map((type) => (
          <div key={type.id} className="ods-preview-type" data-product-type={type.id}>
            <p className="ods-preview-title">{type.label}</p>
            <Card as="article">
              <SampleCardBody tag={type.tag} title={type.title} body={type.body} />
            </Card>
          </div>
        ))}
      </div>
    </div>
  ),
};

const states = [
  { id: "default", label: "通常", className: undefined },
  { id: "hover", label: "ホバー", className: "ods-card--state-hover" },
  { id: "focus", label: "フォーカス", className: "ods-card--state-focus" },
  { id: "active", label: "押下", className: "ods-card--state-active" },
] as const;

export const LinkStates: Story = {
  name: "リンクの状態",
  render: () => (
    <div className="ods-preview">
      <div className="ods-preview-row ods-preview-row--cards">
        {states.map((state) => (
          <div key={state.id} className="ods-preview-item ods-preview-item--card">
            <span className="ods-preview-label">{state.label}</span>
            <Card href="#article" className={state.className}>
              <SampleCardBody
                tag="CSS"
                title="余白の段階をそろえる"
                body="リンクのカードだけ、ホバーで薄いグレー、押下で少し沈みます。"
              />
            </Card>
          </div>
        ))}
      </div>
    </div>
  ),
};

export const Mobile: Story = {
  name: "SP",
  globals: { viewport: { value: "sp390", isRotated: false } },
  parameters: { layout: "fullscreen" },
  render: () => (
    <div className="ods-preview">
      <div className="ods-preview-sp">
        <div className="ods-preview-stack">
          <Card href="#article">
            <SampleCardBody
              tag="CSS"
              title="余白の段階をそろえる"
              body="狭い画面では内側の余白を詰め、文字が縦に割れないようにします。"
            />
          </Card>
        </div>
      </div>
      <div className="ods-preview-sp">
        <div className="ods-preview-stack">
          <Card as="article">
            <SampleCardBody
              tag="HTML"
              title="見出しの順番を守る"
              body="狭い画面でも横にはみ出さず、本文が読める幅を保ちます。"
            />
          </Card>
        </div>
      </div>
    </div>
  ),
};

const listItems = [
  { tag: "CSS", title: "余白の段階をそろえる", body: "見出しと本文の間隔をそろえます。" },
  { tag: "HTML", title: "見出しの順番を守る", body: "横にはみ出しません。" },
  { tag: "CSS", title: "読みやすい行の長さ", body: "要点を短いカードにまとめます。" },
  { tag: "UI設計", title: "操作の順番をそろえる", body: "迷わず次の操作へ進めます。" },
  { tag: "HTML", title: "一覧から本文へ進む", body: "一覧から記事を開けます。" },
  { tag: "CSS", title: "狭い画面でも読める幅", body: "文字が縦に割れません。" },
] as const;

function CardListSample({ columns }: { columns: number }) {
  return (
    <ul
      className="ods-card-list"
      style={{ ["--ods-card-list-columns" as string]: String(columns) }}
    >
      {listItems.map((item) => (
        <li key={item.title}>
          <Card as="article">
            <SampleCardBody tag={item.tag} title={item.title} body={item.body} />
          </Card>
        </li>
      ))}
    </ul>
  );
}

export const ListDesktopTwoColumns: Story = {
  name: "一覧・デスクトップ2列の例",
  parameters: { layout: "fullscreen" },
  render: () => (
    <div className="ods-preview" style={{ padding: "var(--space-24)" }}>
      <p className="ods-preview-title">デスクトップで2列を選んだ例</p>
      <CardListSample columns={2} />
    </div>
  ),
};

export const ListDesktopThreeColumns: Story = {
  name: "一覧・デスクトップ3列の例",
  parameters: { layout: "fullscreen" },
  render: () => (
    <div className="ods-preview" style={{ padding: "var(--space-24)" }}>
      <p className="ods-preview-title">デスクトップで3列を選んだ例</p>
      <CardListSample columns={3} />
    </div>
  ),
};

export const ListMobile: Story = {
  name: "一覧・SP",
  globals: { viewport: { value: "sp390", isRotated: false } },
  parameters: { layout: "fullscreen" },
  render: () => (
    <div className="ods-preview-sp">
      <CardListSample columns={2} />
    </div>
  ),
};
