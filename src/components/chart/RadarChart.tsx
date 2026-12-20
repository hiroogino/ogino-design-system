import { ChartFrame } from "./ChartFrame";
import { polarPoint } from "./chart-utils";

export type RadarChartItem = {
  label: string;
  value: number;
};

export type RadarChartProps = {
  title?: string;
  items?: RadarChartItem[];
  source?: string;
};

const DEFAULT_ITEMS: RadarChartItem[] = [
  { label: "設計", value: 4 },
  { label: "実装", value: 3 },
  { label: "品質", value: 4 },
  { label: "運用", value: 2 },
  { label: "調整・連携", value: 5 },
  { label: "学習", value: 3 },
];

type RadarSpec = {
  variant: "desktop" | "sp";
  viewBox: string;
  cx: number;
  cy: number;
  radius: number;
  labels: Array<{ x: number; y: number; anchor: "start" | "middle" | "end" }>;
};

const DESKTOP_SPEC: RadarSpec = {
  variant: "desktop",
  viewBox: "0 0 420 290",
  cx: 210,
  cy: 145,
  radius: 100,
  labels: [
    { x: 210, y: 29, anchor: "middle" },
    { x: 308.7, y: 92.5, anchor: "start" },
    { x: 308.7, y: 206.5, anchor: "start" },
    { x: 210, y: 272, anchor: "middle" },
    { x: 111.3, y: 206.6, anchor: "end" },
    { x: 111.3, y: 92.5, anchor: "end" },
  ],
};

const SP_SPEC: RadarSpec = {
  variant: "sp",
  viewBox: "0 0 330 250",
  cx: 165,
  cy: 125,
  radius: 78,
  labels: [
    { x: 165, y: 31, anchor: "middle" },
    { x: 244.7, y: 83.2, anchor: "start" },
    { x: 244.7, y: 175.2, anchor: "start" },
    { x: 165, y: 229, anchor: "middle" },
    { x: 85.3, y: 175.2, anchor: "end" },
    { x: 85.3, y: 83.2, anchor: "end" },
  ],
};

function round1(value: number): string {
  return (Math.round(value * 10) / 10).toFixed(1);
}

function pointAt(spec: RadarSpec, radius: number, index: number, total: number) {
  const point = polarPoint(spec.cx, spec.cy, radius, index, total);
  return { x: round1(point.x), y: round1(point.y) };
}

function polygonPoints(spec: RadarSpec, radius: number, total: number): string {
  return Array.from({ length: total }, (_, index) => {
    const point = pointAt(spec, radius, index, total);
    return `${point.x},${point.y}`;
  }).join(" ");
}

function RadarSvg({ spec, items }: { spec: RadarSpec; items: RadarChartItem[] }) {
  const total = items.length;
  const valuePoints = items
    .map((item, index) => {
      const point = pointAt(spec, (item.value / 5) * spec.radius, index, total);
      return `${point.x},${point.y}`;
    })
    .join(" ");
  const levels = [1, 2, 3, 4, 5];

  return (
    <svg
      className={`ods-radar-chart ods-radar-chart--${spec.variant}`}
      viewBox={spec.viewBox}
      role="img"
      aria-label="仕事の適性"
    >
      <polygon className="ods-radar-chart__fill" points={valuePoints} />
      {levels.map((level) => (
        <polygon
          key={level}
          className={level === 5 ? "ods-radar-chart__grid ods-radar-chart__grid--outer" : "ods-radar-chart__grid"}
          points={polygonPoints(spec, (level / 5) * spec.radius, total)}
        />
      ))}
      {items.map((item, index) => {
        const end = pointAt(spec, spec.radius, index, total);
        return (
          <line
            key={item.label}
            className="ods-radar-chart__axis"
            x1={spec.cx}
            y1={spec.cy}
            x2={end.x}
            y2={end.y}
          />
        );
      })}
      <polygon className="ods-radar-chart__outline" points={valuePoints} />
      {items.map((item, index) => {
        const point = pointAt(spec, (item.value / 5) * spec.radius, index, total);
        return (
          <circle
            key={item.label}
            className="ods-radar-chart__dot"
            cx={point.x}
            cy={point.y}
            r="4"
            fill="var(--color-bg-default)"
            stroke="var(--color-text-primary)"
            strokeWidth="2"
          />
        );
      })}
      {items.map((item, index) => {
        const preset = total === spec.labels.length ? spec.labels[index] : undefined;
        const fallback = polarPoint(spec.cx, spec.cy, spec.radius + 28, index, total);
        return (
          <text
            key={item.label}
            className="ods-radar-chart__label"
            x={preset ? preset.x : fallback.x}
            y={preset ? preset.y : fallback.y}
            textAnchor={preset ? preset.anchor : "middle"}
            dominantBaseline="middle"
          >
            {item.label}
          </text>
        );
      })}
    </svg>
  );
}

/** 仕事の適性のレーダーチャート。目盛りは1〜5。図の中に数字は入れない。 */
export function RadarChart({
  title = "仕事の適性",
  items = DEFAULT_ITEMS,
  source = "出典：架空のサンプルデータ（表示確認用）。目盛りは1〜5です。",
}: RadarChartProps) {
  return (
    <ChartFrame className="ods-chart--radar" title={title} note="架空のサンプルデータ" source={source}>
      <RadarSvg spec={DESKTOP_SPEC} items={items} />
      <RadarSvg spec={SP_SPEC} items={items} />
    </ChartFrame>
  );
}
