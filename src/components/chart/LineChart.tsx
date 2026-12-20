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

/** 確認案の推移に合わせた架空の値。最新月のフロントエンドは 81。 */
const DEFAULT_POINTS: LineChartPoint[] = [
  { label: "7月", frontend: 72, average: 66 },
  { label: "8月", frontend: 74, average: 67 },
  { label: "9月", frontend: 75, average: 68 },
  { label: "10月", frontend: 77, average: 69 },
  { label: "11月", frontend: 79, average: 69 },
  { label: "12月", frontend: 81, average: 70 },
];

const AXIS_TICKS = [90, 80, 70, 60] as const;
const AXIS_MIN = 60;
const AXIS_MAX = 90;

function pointAt(
  index: number,
  value: number,
  count: number,
  width: number,
  padX: number,
  plotTop: number,
  plotBottom: number,
): { x: number; y: number } {
  const innerW = width - padX * 2;
  const innerH = plotBottom - plotTop;
  return {
    x: padX + (innerW * index) / Math.max(count - 1, 1),
    y: plotBottom - ((value - AXIS_MIN) / (AXIS_MAX - AXIS_MIN)) * innerH,
  };
}

function toPath(
  values: number[],
  width: number,
  padX: number,
  plotTop: number,
  plotBottom: number,
): string {
  return values
    .map((value, index) => {
      const point = pointAt(index, value, values.length, width, padX, plotTop, plotBottom);
      return `${index === 0 ? "M" : "L"}${point.x} ${point.y}`;
    })
    .join(" ");
}

/** 月別の平均案件単価の推移。線は濃紺、最新月の点はアンバー。 */
export function LineChart({
  title = "月別の平均案件単価の推移（万円／月）",
  points = DEFAULT_POINTS,
  source,
}: LineChartProps) {
  const width = 540;
  const height = 210;
  const padX = 48;
  const plotTop = 24;
  const plotBottom = 156;
  const frontend = points.map((point) => point.frontend);
  const average = points.map((point) => point.average);
  const latest = pointAt(
    points.length - 1,
    points[points.length - 1]?.frontend ?? AXIS_MIN,
    points.length,
    width,
    padX,
    plotTop,
    plotBottom,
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
      note="架空のサンプルデータ"
      source={
        source ?? (
          <>
            <span className="ods-chart__source-text ods-chart__source-text--mid">
              出典：架空のサンプルデータ（表示確認用）。単位：万円／月。
            </span>
            <span className="ods-chart__source-text ods-chart__source-text--sp">
              出典：架空のサンプルデータ（表示確認用）。
            </span>
          </>
        )
      }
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
        {AXIS_TICKS.map((tick) => {
          const y = pointAt(0, tick, 1, width, padX, plotTop, plotBottom).y;
          return (
            <g key={tick}>
              <line
                className={tick === AXIS_MIN ? "ods-line-chart__axis" : "ods-line-chart__grid"}
                x1={padX - 12}
                y1={y}
                x2={width - 24}
                y2={y}
              />
              <text className="ods-line-chart__tick" x={padX - 18} y={y + 4} textAnchor="end">
                {tick}
              </text>
            </g>
          );
        })}
        <path
          className="ods-line-chart__line ods-line-chart__line--average"
          d={toPath(average, width, padX, plotTop, plotBottom)}
        />
        <path
          className="ods-line-chart__line ods-line-chart__line--frontend"
          d={toPath(frontend, width, padX, plotTop, plotBottom)}
        />
        {points.map((point, index) => {
          const frontendPoint = pointAt(
            index,
            point.frontend,
            points.length,
            width,
            padX,
            plotTop,
            plotBottom,
          );
          const averagePoint = pointAt(
            index,
            point.average,
            points.length,
            width,
            padX,
            plotTop,
            plotBottom,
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
                r="4"
              />
              <text
                className="ods-line-chart__month"
                x={frontendPoint.x}
                y={plotBottom + 22}
                textAnchor="middle"
              >
                {point.label}
              </text>
            </g>
          );
        })}
        <text className="ods-line-chart__latest-value" x={latest.x} y={latest.y - 16} textAnchor="middle">
          {points[points.length - 1]?.frontend}万
        </text>
        <g>
          <rect
            className="ods-line-chart__latest-flag"
            x={latest.x - 22}
            y="6"
            width="44"
            height="20"
            rx="4"
          />
          <text className="ods-line-chart__latest" x={latest.x} y="20" textAnchor="middle">
            最新月
          </text>
        </g>
      </svg>
    </ChartFrame>
  );
}
