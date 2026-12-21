import type { HTMLAttributes, ReactNode } from "react";

export type HeadingLevel = 1 | 2 | 3 | 4;
export type DisplayKind = "portfolio" | "service";

export type HeadingProps = {
  /** 1〜4。省略時は 2 */
  level?: HeadingLevel;
  children: ReactNode;
} & Omit<HTMLAttributes<HTMLHeadingElement>, "children">;

export type DisplayTitleProps = {
  /** portfolio は明朝のキャッチコピー。service はゴシック＋ Amber の { } */
  kind?: DisplayKind;
  children: ReactNode;
} & Omit<HTMLAttributes<HTMLHeadingElement>, "children">;

function cx(...parts: Array<string | undefined | false>): string {
  return parts.filter(Boolean).join(" ");
}

/** 本文の見出し H1〜H4。文字は濃紺。 */
export function Heading({ level = 2, className, children, ...rest }: HeadingProps) {
  const Tag = `h${level}` as const;
  return (
    <Tag className={cx("ods-heading", `ods-heading--${level}`, className)} {...rest}>
      {children}
    </Tag>
  );
}

/** 入口の大きいタイトル。portfolio は { } なし、service は aria-hidden の { }。 */
export function DisplayTitle({
  kind = "service",
  className,
  children,
  ...rest
}: DisplayTitleProps) {
  return (
    <h1
      className={cx(
        "ods-display",
        kind === "portfolio" ? "ods-display--portfolio" : "ods-display--service",
        className,
      )}
      {...rest}
    >
      {kind === "service" ? (
        <span className="ods-display__brace" aria-hidden="true">
          {"{"}
        </span>
      ) : null}
      <span className="ods-display__text">{children}</span>
      {kind === "service" ? (
        <span className="ods-display__brace" aria-hidden="true">
          {"}"}
        </span>
      ) : null}
    </h1>
  );
}
