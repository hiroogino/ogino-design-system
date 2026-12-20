import { ChartFrame, ChartLegend } from "./ChartFrame";

export type BarChartItem = {
  label: string;
  current: number;
  previous: number;
};

export type BarChartProps = {
  title?: string;
  items?: BarChartItem[];
  source?: string;
};

const DEFAULT_ITEMS: BarChartItem[] = [
  { label: "コーダー", current: 620, previous: 580 },
  { label: "マークアップ", current: 710, previous: 670 },
  { label: "UI / 実装", current: 780, previous: 740 },
  { label: "フロントエンド", current: 860, previous: 810 },
  { label: "UI / アーキテクト", current: 740, previous: 700 },
];

function splitLabel(label: string): string[] {
  if (label.includes(" / ")) {
    const [left, right] = label.split(" / ");
    return [`${left} /`, right];
  }
  return [label];
}

/** 職種別の想定年収の棒グラフ。現在の相場はアンバー、前年水準はグレー。 */
export function BarChart({
  title = "職種別の想定年収（中央値・万円）",
  items = DEFAULT_ITEMS,
  source = "出典：架空のサンプルデータ",
}: BarChartProps) {
  const maxValue = Math.max(...items.flatMap((item) => [item.current, item.previous]), 1);
  const peak = Math.max(...items.map((item) => item.current));

  return (
    <ChartFrame
      title={title}
      source={source}
      legend={
        <ChartLegend
          items={[
            { label: "現在の相場", tone: "current" },
            { label: "前年水準", tone: "previous" },
          ]}
        />
      }
    >
      <div className="ods-bar-chart">
        {items.map((item) => {
          const lines = splitLabel(item.label);
          return (
            <div key={item.label} className="ods-bar-chart__group">
              <div className="ods-bar-chart__bars">
                <div className="ods-bar-chart__bar-wrap">
                  {item.current === peak ? (
                    <span className="ods-bar-chart__peak">最高値</span>
                  ) : (
                    <span className="ods-bar-chart__value">{item.current}</span>
                  )}
                  <span
                    className="ods-bar-chart__bar ods-bar-chart__bar--current"
                    style={{
                      ["--ods-bar-ratio" as string]: `${(item.current / maxValue) * 100}%`,
                    }}
                  />
                </div>
                <div className="ods-bar-chart__bar-wrap">
                  <span className="ods-bar-chart__value">{item.previous}</span>
                  <span
                    className="ods-bar-chart__bar ods-bar-chart__bar--previous"
                    style={{
                      ["--ods-bar-ratio" as string]: `${(item.previous / maxValue) * 100}%`,
                    }}
                  />
                </div>
              </div>
              <p
                className={
                  lines.length === 1
                    ? "ods-bar-chart__label ods-bar-chart__label--single"
                    : "ods-bar-chart__label"
                }
              >
                {lines.map((line) => (
                  <span key={line} className="ods-bar-chart__label-line">
                    {line}
                  </span>
                ))}
              </p>
            </div>
          );
        })}
      </div>
    </ChartFrame>
  );
}
