import type { AnchorHTMLAttributes, HTMLAttributes, ReactNode } from "react";

export type CardElement = "div" | "article" | "section";

type CardOwnProps = {
  /** 指定するとカード全体をリンクにする */
  href?: string;
  /** href が無いときの要素。既定は div */
  as?: CardElement;
  /** カードの中身。空なら何も出さない */
  children: ReactNode;
};

export type CardProps = CardOwnProps &
  Omit<HTMLAttributes<HTMLElement>, keyof CardOwnProps> &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof CardOwnProps | "href">;

function isEmpty(children: ReactNode): boolean {
  if (children == null || typeof children === "boolean") return true;
  if (typeof children === "string" || typeof children === "number") {
    return String(children).trim() === "";
  }
  if (Array.isArray(children)) {
    return children.length === 0 || children.every(isEmpty);
  }
  return false;
}

function cx(...parts: Array<string | undefined | false>): string {
  return parts.filter(Boolean).join(" ");
}

/** 3タイプ共通のカード。href があるときはリンク、ないときは as の要素。 */
export function Card({ href, as = "div", className, children, ...rest }: CardProps) {
  if (isEmpty(children)) return null;

  const classes = cx("ods-card", Boolean(href) && "ods-card--link", className);

  if (href) {
    return (
      <a className={classes} href={href} {...rest}>
        {children}
      </a>
    );
  }

  const Tag = as;
  return (
    <Tag className={classes} {...rest}>
      {children}
    </Tag>
  );
}
