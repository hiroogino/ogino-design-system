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
  const radius = 68;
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
            { label: "それ以外", tone: "compare" },
          ]}
        />
      }
    >
      <div className="ods-donut-body">
        <div className="ods-donut-chart">
          <svg className="ods-donut-chart__svg" viewBox="15 15 170 170" role="img" aria-label={title}>
            <circle
              className="ods-donut-chart__track"
              cx="100"
              cy="100"
              r={radius}
              fill="none"
              strokeWidth="30"
            />
            <circle
              className="ods-donut-chart__value"
              cx="100"
              cy="100"
              r={radius}
              fill="none"
              strokeWidth="30"
              strokeDasharray={`${remote} ${circumference - remote}`}
              transform="rotate(-90 100 100)"
            />
            <circle className="ods-donut-chart__ring" cx="100" cy="100" r="83" />
            <circle className="ods-donut-chart__ring" cx="100" cy="100" r="53" />
          </svg>
          <div className="ods-donut-chart__center">
            <p className="ods-donut-chart__center-label">フルリモート率</p>
            <p className="ods-donut-chart__center-value">
              {rate}
              <small>%</small>
            </p>
          </div>
        </div>
      </div>
    </ChartFrame>
  );
}
