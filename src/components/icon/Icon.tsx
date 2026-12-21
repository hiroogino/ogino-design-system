import type { SVGAttributes } from "react";

export type IconName =
  | "menu"
  | "close"
  | "chevron-down"
  | "chevron-up"
  | "external"
  | "search";

export type IconSize = 16 | 20;

export type IconProps = {
  /** 機能アイコンの種類 */
  name: IconName;
  /** 16 は本文・リンク横、20 はボタン・ヘッダー内 */
  size?: IconSize;
} & Omit<SVGAttributes<SVGSVGElement>, "children" | "name">;

function cx(...parts: Array<string | undefined | false>): string {
  return parts.filter(Boolean).join(" ");
}

function IconPaths({ name }: { name: IconName }) {
  switch (name) {
    case "menu":
      return (
        <>
          <path d="M3 6h18" />
          <path d="M3 12h18" />
          <path d="M3 18h18" />
        </>
      );
    case "close":
      return (
        <>
          <path d="M6 6l12 12" />
          <path d="M18 6L6 18" />
        </>
      );
    case "chevron-down":
      return <path d="M6 9l6 6 6-6" />;
    case "chevron-up":
      return <path d="M6 15l6-6 6 6" />;
    case "external":
      return (
        <>
          <path d="M7 17L17 7" />
          <path d="M9 7h8v8" />
        </>
      );
    case "search":
      return (
        <>
          <circle cx="11" cy="11" r="6" />
          <path d="M16 16l4 4" />
        </>
      );
  }
}

/** 機能に必要な最小限のアイコン。線幅 2px、色は currentColor。 */
export function Icon({ name, size = 16, className, ...rest }: IconProps) {
  return (
    <svg
      className={cx("ods-icon", size === 20 ? "ods-icon--20" : "ods-icon--16", className)}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      <IconPaths name={name} />
    </svg>
  );
}
