import type { AnchorHTMLAttributes, ReactNode } from "react";

export type TextLinkProps = {
  href?: string;
  /** Slate 背景の上に置く */
  inverse?: boolean;
  disabled?: boolean;
  children: ReactNode;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "children">;

function cx(...parts: Array<string | undefined | false>): string {
  return parts.filter(Boolean).join(" ");
}

/** 本文中のテキストリンク。無効なときは href を外し、aria-disabled を付ける。 */
export function TextLink({
  href,
  inverse = false,
  disabled = false,
  className,
  children,
  ...rest
}: TextLinkProps) {
  const classes = cx("ods-link", inverse && "ods-link--inverse", className);

  if (disabled) {
    return (
      <a className={classes} aria-disabled="true" tabIndex={-1} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <a className={classes} href={href} {...rest}>
      {children}
    </a>
  );
}
