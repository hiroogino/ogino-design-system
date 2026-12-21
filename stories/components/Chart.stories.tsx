import type { Meta, StoryObj } from "@storybook/react-vite";
import { BarChart } from "../../src/components/chart/BarChart";
import { DonutChart } from "../../src/components/chart/DonutChart";
import { LineChart } from "../../src/components/chart/LineChart";
import { RadarChart } from "../../src/components/chart/RadarChart";
import "./preview.css";

const meta = {
  title: "コンポーネント/Chart",
  component: BarChart,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
} satisfies Meta<typeof BarChart>;

export default meta;
type Story = StoryObj<typeof meta>;

function ChartBoard() {
  return (
    <div className="ods-preview">
      <div className="ods-chart-row">
        <BarChart />
        <LineChart />
      </div>
      <div className="ods-chart-row">
        <DonutChart />
        <RadarChart />
      </div>
    </div>
  );
}

export const Desktop: Story = {
  name: "デスクトップ",
  render: () => <ChartBoard />,
};

export const Mid820: Story = {
  name: "中間幅 820px",
  globals: { viewport: { value: "mid820", isRotated: false } },
  render: () => <ChartBoard />,
};

export const Sp390: Story = {
  name: "スマホ 390px",
  globals: { viewport: { value: "sp390", isRotated: false } },
  parameters: { layout: "fullscreen" },
  render: () => (
    <div className="ods-preview-sp ods-preview-sp--chart">
      <ChartBoard />
    </div>
  ),
};

export const Bar: Story = {
  name: "棒グラフ",
  render: () => <BarChart />,
};

export const Line: Story = {
  name: "折れ線グラフ",
  render: () => <LineChart />,
};

export const Donut: Story = {
  name: "ドーナツ型の円グラフ",
  render: () => <DonutChart />,
};

export const Radar: Story = {
  name: "レーダーチャート",
  render: () => <RadarChart />,
};
