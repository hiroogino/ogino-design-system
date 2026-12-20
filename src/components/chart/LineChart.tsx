import { ChartFrame, ChartLegend } from "./ChartFrame";

export type LineChartPoint = {
  label: string;
  frontend: number;
  average: number;
};

export type LineChartProps = {
  title?: string;
  points?: LineChartPoint[];
  source?: string;
};

const DEFAULT_POINTS: LineChartPoint[] = [
  { label: "7月", frontend: 52, average: 48 },
  { label: "8月", frontend: 54, average: 49 },
  { label: "9月", frontend: 57, average: 51 },
  { label: "10月", frontend: 59, average: 53 },
  { label: "11月", frontend: 62, average: 55 },
  { label: "12月", frontend: 65, average: 57 },
];

function toPath(
  values: number[],
  width: number,
  height: number,
  padX: number,
  padY: number,
  min: number,
  max: number,
): string {
  const innerW = width - padX * 2;
  const innerH = height - padY * 2;
  return values
    .map((value, index) => {
      const x = padX + (innerW * index) / Math.max(values.length - 1, 1);
      const y = padY + innerH - ((value - min) / Math.max(max - min, 1)) * innerH;
      return `${index === 0 ? "M" : "L"}${x} ${y}`;
    })
    .join(" ");
}

function pointAt(
  index: number,
  value: number,
  count: number,
  width: number,
  height: number,
  padX: number,
  padY: number,
  min: number,
  max: number,
): { x: number; y: number } {
  const innerW = width - padX * 2;
  const innerH = height - padY * 2;
  return {
    x: padX + (innerW * index) / Math.max(count - 1, 1),
    y: padY + innerH - ((value - min) / Math.max(max - min, 1)) * innerH,
  };
}

/** 月別の平均案件単価の推移。線は濃紺、最新月の点はアンバー。 */
export function LineChart({
  title = "月別の平均案件単価の推移（万円／月）",
  points = DEFAULT_POINTS,
  source = "出典：架空のサンプルデータ",
}: LineChartProps) {
  const width = 640;
  const height = 280;
  const padX = 36;
  const padY = 28;
  const values = points.flatMap((point) => [point.frontend, point.average]);
  const min = Math.min(...values) - 4;
  const max = Math.max(...values) + 4;
  const frontend = points.map((point) => point.frontend);
  const average = points.map((point) => point.average);
  const latest = pointAt(
    points.length - 1,
    points[points.length - 1]?.frontend ?? 0,
    points.length,
    width,
    height,
    padX,
    padY,
    min,
    max,
  );

  return (
    <ChartFrame
      title={
        title === "月別の平均案件単価の推移（万円／月）" ? (
          <>
            月別の平均案件単価の推移
            <span className="ods-chart__keep">（万円／月）</span>
          </>
        ) : (
          title
        )
      }
      source={source}
      legend={
        <ChartLegend
          items={[
            { label: "フロントエンド", tone: "line" },
            { label: "全体平均", tone: "muted" },
          ]}
        />
      }
    >
      <svg
        className="ods-line-chart"
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label={title}
      >
        <path
          className="ods-line-chart__line ods-line-chart__line--average"
          d={toPath(average, width, height, padX, padY, min, max)}
        />
        <path
          className="ods-line-chart__line ods-line-chart__line--frontend"
          d={toPath(frontend, width, height, padX, padY, min, max)}
        />
        {points.map((point, index) => {
          const frontendPoint = pointAt(
            index,
            point.frontend,
            points.length,
            width,
            height,
            padX,
            padY,
            min,
            max,
          );
          const averagePoint = pointAt(
            index,
            point.average,
            points.length,
            width,
            height,
            padX,
            padY,
            min,
            max,
          );
          const isLatest = index === points.length - 1;
          return (
            <g key={point.label}>
              <circle
                className="ods-line-chart__dot ods-line-chart__dot--average"
                cx={averagePoint.x}
                cy={averagePoint.y}
                r="4"
              />
              <circle
                className={
                  isLatest
                    ? "ods-line-chart__dot ods-line-chart__dot--latest"
                    : "ods-line-chart__dot ods-line-chart__dot--frontend"
                }
                cx={frontendPoint.x}
                cy={frontendPoint.y}
                r={isLatest ? 6 : 4}
              />
              <text
                className="ods-line-chart__month"
                x={frontendPoint.x}
                y={height - 6}
                textAnchor="middle"
              >
                {point.label}
              </text>
            </g>
          );
        })}
        <text className="ods-line-chart__latest" x={latest.x} y={latest.y - 14} textAnchor="middle">
          最新月
        </text>
      </svg>
    </ChartFrame>
  );
}
