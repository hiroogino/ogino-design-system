import { ChartFrame } from "./ChartFrame";
import { polarPoint, polygonPoints } from "./chart-utils";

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

/** 仕事の適性のレーダーチャート。目盛りは1〜5。図の中に数字は入れない。 */
export function RadarChart({
  title = "仕事の適性",
  items = DEFAULT_ITEMS,
  source = "出典：架空のサンプルデータ（表示確認用）。目盛りは1〜5です。",
}: RadarChartProps) {
  const size = 320;
  const cx = size / 2;
  const cy = size / 2 + 8;
  const maxRadius = 108;
  const levels = [1, 2, 3, 4, 5];
  const valuePoints = items
    .map((item, index) => {
      const point = polarPoint(cx, cy, (item.value / 5) * maxRadius, index, items.length);
      return `${point.x},${point.y}`;
    })
    .join(" ");

  return (
    <ChartFrame className="ods-chart--radar" title={title} note="架空のサンプルデータ" source={source}>
      <svg className="ods-radar-chart" viewBox={`0 0 ${size} ${size}`} role="img" aria-label={title}>
        {levels.map((level) => (
          <polygon
            key={level}
            className="ods-radar-chart__grid"
            points={polygonPoints(cx, cy, (level / 5) * maxRadius, items.length)}
          />
        ))}
        {items.map((item, index) => {
          const end = polarPoint(cx, cy, maxRadius, index, items.length);
          return (
            <line
              key={item.label}
              className="ods-radar-chart__axis"
              x1={cx}
              y1={cy}
              x2={end.x}
              y2={end.y}
            />
          );
        })}
        <polygon className="ods-radar-chart__fill" points={valuePoints} />
        {items.map((item, index) => {
          const label = polarPoint(cx, cy, maxRadius + 28, index, items.length);
          return (
            <text
              key={item.label}
              className="ods-radar-chart__label"
              x={label.x}
              y={label.y}
              textAnchor="middle"
              dominantBaseline="middle"
            >
              {item.label}
            </text>
          );
        })}
      </svg>
    </ChartFrame>
  );
}
