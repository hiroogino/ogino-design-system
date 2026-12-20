import { ChartFrame, ChartLegend } from "./ChartFrame";

export type DonutChartProps = {
  title?: string;
  rate?: number;
  source?: string;
};

/** 働き方の割合。中央にフルリモート率を出す。 */
export function DonutChart({
  title = "働き方の割合",
  rate = 62,
  source = "出典：架空のサンプルデータ（表示確認用）。",
}: DonutChartProps) {
  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const remote = (rate / 100) * circumference;

  return (
    <ChartFrame
      className="ods-chart--donut"
      title={title}
      source={source}
      note="架空のサンプルデータ"
      legend={
        <ChartLegend
          items={[
            { label: "フルリモート", tone: "current" },
            { label: "それ以外", tone: "previous" },
          ]}
        />
      }
    >
      <div className="ods-donut-chart">
        <svg className="ods-donut-chart__svg" viewBox="0 0 120 120" role="img" aria-label={title}>
          <circle
            className="ods-donut-chart__track"
            cx="60"
            cy="60"
            r={radius}
            fill="none"
            strokeWidth="16"
          />
          <circle
            className="ods-donut-chart__value"
            cx="60"
            cy="60"
            r={radius}
            fill="none"
            strokeWidth="16"
            strokeDasharray={`${remote} ${circumference - remote}`}
            strokeDashoffset={circumference * 0.25}
            transform="rotate(-90 60 60)"
          />
        </svg>
        <div className="ods-donut-chart__center">
          <p className="ods-donut-chart__center-label">フルリモート率</p>
          <p className="ods-donut-chart__center-value">{rate}%</p>
        </div>
      </div>
    </ChartFrame>
  );
}
