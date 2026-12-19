import type { HTMLAttributes, ReactNode } from "react";

export type BadgeVariant = "label" | "entry" | "beta" | "example";

export type BadgeProps = {
  /** 薄いアンバーのラベル / 赤い点つきの入口ラベル / ベータ版 / コード例の「例」 */
  variant?: BadgeVariant;
  /** 表示する文字。「毎日更新」「ベータ版」「例」など */
  children?: ReactNode;
} & Omit<HTMLAttributes<HTMLSpanElement>, "children">;

function isBlank(children: ReactNode): boolean {
  if (children == null || typeof children === "boolean") return true;
  if (typeof children === "string" || typeof children === "number") {
    return String(children).trim() === "";
  }
  return false;
}

function cx(...parts: Array<string | undefined | false>): string {
  return parts.filter(Boolean).join(" ");
}

/** 押せないラベル。文字が空なら何も出さない。 */
export function Badge({ variant = "label", className, children, ...rest }: BadgeProps) {
  if (isBlank(children)) return null;

  return (
    <span className={cx("ods-badge", `ods-badge--${variant}`, className)} {...rest}>
      {variant === "entry" ? <span className="ods-badge__dot" aria-hidden="true" /> : null}
      {children}
    </span>
  );
}
