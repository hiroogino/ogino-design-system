import type { HTMLAttributes } from "react";

export type FooterLink = {
  href: string;
  label: string;
};

export type FooterProps = {
  /** サイト名または氏名 */
  name: string;
  /** 短い説明 */
  description: string;
  /** フッターのリンク */
  links: FooterLink[];
  /** 著作権表示 */
  copyright: string;
} & Omit<HTMLAttributes<HTMLElement>, "children">;

function cx(...parts: Array<string | undefined | false>): string {
  return parts.filter(Boolean).join(" ");
}

function Description({ text }: { text: string }) {
  const marker = "CSSを書き出せるツール（仮）";
  const index = text.lastIndexOf(marker);
  if (index === -1) {
    return <p className="ods-footer__description">{text}</p>;
  }

  return (
    <p className="ods-footer__description">
      {text.slice(0, index)}
      <span className="ods-footer__keep">{marker}</span>
      {text.slice(index + marker.length)}
    </p>
  );
}

/** 3タイプ共通のフッター。色と上線は data-product-type の --type-footer-* で切り替える。 */
export function Footer({
  name,
  description,
  links,
  copyright,
  className,
  ...rest
}: FooterProps) {
  return (
    <footer className={cx("ods-footer", className)} {...rest}>
      <div className="ods-footer__inner">
        <div className="ods-footer__brand">
          <p className="ods-footer__name">{name}</p>
          <Description text={description} />
        </div>
        <nav className="ods-footer__nav">
          <ul className="ods-footer__list">
            {links.map((link) => (
              <li key={`${link.href}-${link.label}`} className="ods-footer__item">
                <a className="ods-footer__link" href={link.href}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <p className="ods-footer__copyright">{copyright}</p>
      </div>
    </footer>
  );
}
