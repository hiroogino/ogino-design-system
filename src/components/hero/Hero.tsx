import type { HTMLAttributes, ReactNode } from "react";
import { Badge } from "../badge/Badge";

export type HeroProps = {
  /** サービス名（media / tool）、または portfolio のキャッチコピー */
  title: string;
  /** 赤い点つきの入口ラベル。「毎日更新」など */
  label?: string;
  /** リード文 */
  lead?: string;
  /** 行動ボタン。Button などを渡す */
  actions?: ReactNode;
  /** 但し書きやコード例などの枠 */
  note?: ReactNode;
  /**
   * { } の表示。省略時は data-product-type に従う
   * （media / tool は表示、portfolio は非表示）。
   * 記号は aria-hidden の span で出し、CSS の ::before / ::after は使わない。
   */
  showBrackets?: boolean;
} & Omit<HTMLAttributes<HTMLElement>, "title">;

function isBlank(value: ReactNode): boolean {
  if (value == null || typeof value === "boolean") return true;
  if (typeof value === "string" || typeof value === "number") {
    return String(value).trim() === "";
  }
  return false;
}

function cx(...parts: Array<string | undefined | false>): string {
  return parts.filter(Boolean).join(" ");
}

/** 入口のヒーロー。ラベル・リード・ボタン・但し書きは渡したものだけ出す。 */
export function Hero({
  title,
  label,
  lead,
  actions,
  note,
  showBrackets,
  className,
  ...rest
}: HeroProps) {
  if (title.trim() === "") return null;

  const hasLabel = !isBlank(label);
  const hasLead = !isBlank(lead);
  const hasActions = !isBlank(actions);
  const hasNote = !isBlank(note);

  const classes = cx(
    "ods-hero",
    hasNote && "ods-hero--has-note",
    showBrackets === true && "ods-hero--brackets",
    showBrackets === false && "ods-hero--no-brackets",
    className,
  );

  return (
    <section className={classes} {...rest}>
      <div className="ods-hero__inner">
        <div className="ods-hero__copy">
          {hasLabel ? <Badge variant="entry">{label}</Badge> : null}
          <h1 className="ods-hero__title">
            <span className="ods-hero__brace" aria-hidden="true">
              {"{"}
            </span>
            {title.split("\n").map((line, index) => (
              <span key={`${index}-${line}`} className="ods-hero__title-line">
                {index > 0 ? <br /> : null}
                {line}
              </span>
            ))}
            <span className="ods-hero__brace" aria-hidden="true">
              {"}"}
            </span>
          </h1>
          {hasLead ? <p className="ods-hero__lead">{lead}</p> : null}
          {hasActions ? <div className="ods-hero__actions">{actions}</div> : null}
        </div>
        {hasNote ? <div className="ods-hero__note">{note}</div> : null}
      </div>
    </section>
  );
}
