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
  { label: "マークアップ", current: 620, previous: 580 },
  { label: "UI実装", current: 710, previous: 670 },
  { label: "フロントエンド", current: 780, previous: 740 },
  { label: "UIアーキテクト", current: 860, previous: 810 },
  { label: "テックリード", current: 740, previous: 700 },
];

/** 確認案の棒の高さ。デスクトップとスマホは同じ比率、中間幅は別の比率。 */
const DESKTOP_HEIGHTS = [
  { previous: 74, current: 80 },
  { previous: 84, current: 92 },
  { previous: 90, current: 102 },
  { previous: 98, current: 114 },
  { previous: 88, current: 96 },
] as const;

const MID_HEIGHTS = [
  { previous: 58, current: 64 },
  { previous: 66, current: 74 },
  { previous: 72, current: 82 },
  { previous: 78, current: 90 },
  { previous: 68, current: 76 },
] as const;

const DESKTOP_PAIR = 120;
const MID_PAIR = 92;

function splitLabel(label: string): string[] {
  if (label === "UI実装") return ["UI", "実装"];
  if (label === "UIアーキテクト") return ["UI", "アーキテクト"];
  return [label];
}

function ratio(height: number, pair: number): string {
  return `${(height / pair) * 100}%`;
}

/** 職種別の想定年収の棒グラフ。現在の相場はアンバー、前年水準はグレー。前年の数値は出さない。 */
export function BarChart({
  title = "職種別の想定年収（中央値・万円）",
  items = DEFAULT_ITEMS,
  source,
}: BarChartProps) {
  const peak = Math.max(...items.map((item) => item.current));

  return (
    <ChartFrame
      title={title}
      note="架空のサンプルデータ"
      source={
        source ?? (
          <>
            <span className="ods-chart__source-text ods-chart__source-text--desktop">
              出典：架空のサンプルデータ（表示確認用）。単位：万円。
            </span>
            <span className="ods-chart__source-text ods-chart__source-text--compact">
              出典：架空のサンプルデータ（表示確認用）。
            </span>
          </>
        )
      }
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
        {items.map((item, index) => {
          const spLines = splitLabel(item.label);
          const desktop = DESKTOP_HEIGHTS[index] ?? DESKTOP_HEIGHTS[0];
          const mid = MID_HEIGHTS[index] ?? MID_HEIGHTS[0];
          return (
            <div key={item.label} className="ods-bar-chart__group">
              <div className="ods-bar-chart__meta">
                {item.current === peak ? (
                  <span className="ods-bar-chart__peak">最高値</span>
                ) : (
                  <span className="ods-bar-chart__peak ods-bar-chart__peak--spacer" aria-hidden="true">
                    最高値
                  </span>
                )}
                <span className="ods-bar-chart__value">{item.current}</span>
              </div>
              <div className="ods-bar-chart__bars">
                <span
                  className="ods-bar-chart__bar ods-bar-chart__bar--previous"
                  style={{
                    ["--ods-bar-previous" as string]: ratio(desktop.previous, DESKTOP_PAIR),
                    ["--ods-bar-previous-mid" as string]: ratio(mid.previous, MID_PAIR),
                  }}
                />
                <span
                  className="ods-bar-chart__bar ods-bar-chart__bar--current"
                  style={{
                    ["--ods-bar-current" as string]: ratio(desktop.current, DESKTOP_PAIR),
                    ["--ods-bar-current-mid" as string]: ratio(mid.current, MID_PAIR),
                  }}
                />
              </div>
              <p className="ods-bar-chart__label ods-bar-chart__label--desktop">
                <span className="ods-bar-chart__label-line">{item.label}</span>
              </p>
              <p
                className={
                  spLines.length === 1
                    ? "ods-bar-chart__label ods-bar-chart__label--sp ods-bar-chart__label--single"
                    : "ods-bar-chart__label ods-bar-chart__label--sp"
                }
              >
                {spLines.map((line) => (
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
