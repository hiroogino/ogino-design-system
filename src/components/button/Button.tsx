import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

export type ButtonVariant = "primary" | "secondary";
export type ButtonWidth = "auto" | "full";

type ButtonOwnProps = {
  /** Primary はアンバー地、Secondary は白地 */
  variant?: ButtonVariant;
  /** full は親の幅いっぱいに広げる（SP の全幅） */
  width?: ButtonWidth;
  /** 指定するとリンクとして描画する。disabled のときは href を付けない */
  href?: string;
  /** 操作できない状態 */
  disabled?: boolean;
  children: ReactNode;
};

export type ButtonProps = ButtonOwnProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonOwnProps> &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof ButtonOwnProps | "href" | "disabled">;

function cx(...parts: Array<string | undefined | false>): string {
  return parts.filter(Boolean).join(" ");
}

/** Primary / Secondary のボタン。href があるときはリンク、ないときは button。 */
export function Button({
  variant = "primary",
  width = "auto",
  href,
  disabled = false,
  className,
  children,
  type,
  ...rest
}: ButtonProps) {
  const classes = cx(
    "ods-button",
    variant === "primary" ? "ods-button--primary" : "ods-button--secondary",
    width === "full" && "ods-button--full",
    className,
  );

  if (href) {
    if (disabled) {
      return (
        <a className={classes} aria-disabled="true" {...rest} tabIndex={-1}>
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

  return (
    <button className={classes} type={type ?? "button"} disabled={disabled} {...rest}>
      {children}
    </button>
  );
}
