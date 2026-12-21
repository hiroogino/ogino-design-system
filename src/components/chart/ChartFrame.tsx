import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "./chart-utils";

export type ChartFrameProps = {
  title: ReactNode;
  legend?: ReactNode;
  note?: ReactNode;
  source?: ReactNode;
  children: ReactNode;
} & Omit<HTMLAttributes<HTMLElement>, "title" | "children">;

/** グラフ共通の枠。見出し、凡例、図、出典を載せる。 */
export function ChartFrame({
  title,
  legend,
  note,
  source,
  className,
  children,
  ...rest
}: ChartFrameProps) {
  return (
    <figure className={cx("ods-chart", className)} {...rest}>
      <div className="ods-chart__head">
        <figcaption className="ods-chart__title">{title}</figcaption>
        {note ? <div className="ods-chart__note">{note}</div> : null}
      </div>
      {legend ? <div className="ods-chart__legend">{legend}</div> : null}
      <div className="ods-chart__plot">{children}</div>
      {source ? <p className="ods-chart__source">{source}</p> : <p className="ods-chart__source ods-chart__source--empty" />}
    </figure>
  );
}

export function ChartLegend({
  items,
}: {
  items: Array<{ label: string; tone: "current" | "previous" | "compare" | "line" | "muted" }>;
}) {
  return (
    <ul className="ods-chart-legend">
      {items.map((item) => (
        <li key={item.label} className="ods-chart-legend__item">
          <span className={cx("ods-chart-legend__swatch", `ods-chart-legend__swatch--${item.tone}`)} />
          <span className="ods-chart-legend__label">{item.label}</span>
        </li>
      ))}
    </ul>
  );
}
