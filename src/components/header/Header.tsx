import {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type HTMLAttributes,
  type MouseEvent as ReactMouseEvent,
} from "react";
import { Button } from "../button/Button";

export type HeaderNavItem = {
  /** リンク先 */
  href: string;
  /** 表示する文字 */
  label: string;
  /** 現在のページなら true。aria-current="page" を付ける */
  current?: boolean;
};

export type HeaderAction = {
  href: string;
  label: string;
};

export type HeaderProps = {
  /** 左に出す名前。メディアはサービス名、ポートフォリオは氏名 */
  brand: string;
  /** 名前のリンク先。省略時は文字だけ */
  brandHref?: string;
  /** メディア型の 30px サービスアイコンを出す。ポートフォリオでは出さない */
  showBrandIcon?: boolean;
  /** ナビ項目 */
  items: HeaderNavItem[];
  /** 右端（SP ではメニュー内）の行動ボタン */
  action?: HeaderAction;
  /** 最初からメニューを開く。Storybook の開いた状態用 */
  defaultOpen?: boolean;
} & Omit<HTMLAttributes<HTMLElement>, "children">;

function cx(...parts: Array<string | undefined | false>): string {
  return parts.filter(Boolean).join(" ");
}

function isSpViewport(): boolean {
  return window.matchMedia("(width <= 768px)").matches;
}

function ServiceIcon({ maskId }: { maskId: string }) {
  const strokeMaskId = `${maskId}-stroke`;
  return (
    <svg
      className="ods-header__icon"
      width="30"
      height="30"
      viewBox="0 0 30 30"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <mask id={maskId} fill="white">
        <path d="M0 8C0 3.58172 3.58172 0 8 0H22C26.4183 0 30 3.58172 30 8V22C30 26.4183 26.4183 30 22 30H8C3.58172 30 0 26.4183 0 22V8Z" />
      </mask>
      <path
        d="M0 8C0 3.58172 3.58172 0 8 0H22C26.4183 0 30 3.58172 30 8V22C30 26.4183 26.4183 30 22 30H8C3.58172 30 0 26.4183 0 22V8Z"
        fill="var(--color-bg-icon)"
      />
      <path
        d="M8 0V1.5H22V0V-1.5H8V0ZM30 8H28.5V22H30H31.5V8H30ZM22 30V28.5H8V30V31.5H22V30ZM0 22H1.5V8H0H-1.5V22H0ZM8 30V28.5C4.41015 28.5 1.5 25.5899 1.5 22H0H-1.5C-1.5 27.2467 2.75329 31.5 8 31.5V30ZM30 22H28.5C28.5 25.5899 25.5899 28.5 22 28.5V30V31.5C27.2467 31.5 31.5 27.2467 31.5 22H30ZM22 0V1.5C25.5899 1.5 28.5 4.41015 28.5 8H30H31.5C31.5 2.7533 27.2467 -1.5 22 -1.5V0ZM8 0V-1.5C2.7533 -1.5 -1.5 2.75329 -1.5 8H0H1.5C1.5 4.41015 4.41015 1.5 8 1.5V0Z"
        fill="var(--color-icon-brand)"
        mask={`url(#${maskId})`}
      />
      <path
        d="M8 9C8 7.89543 8.89543 7 10 7H20C21.1046 7 22 7.89543 22 9V21C22 22.1046 21.1046 23 20 23H10C8.89543 23 8 22.1046 8 21V9Z"
        fill="var(--color-bg-default)"
      />
      <mask id={strokeMaskId} fill="white">
        <path d="M8 9C8 7.89543 8.89543 7 10 7H20C21.1046 7 22 7.89543 22 9V21C22 22.1046 21.1046 23 20 23H10C8.89543 23 8 22.1046 8 21V9Z" />
      </mask>
      <path
        d="M10 23H20C21.1046 23 22 22.1046 22 21V9C22 7.89543 21.1046 7 20 7H10C8.89543 7 8 7.89543 8 9V21C8 22.1046 8.89543 23 10 23Z"
        strokeWidth="3"
        stroke="var(--color-icon-brand)"
        mask={`url(#${strokeMaskId})`}
      />
      <rect x="11" y="12" width="8" height="2" fill="var(--color-icon-brand)" />
      <rect x="11" y="16" width="6" height="2" fill="var(--color-icon-brand)" />
      <circle cx="21.5" cy="8.5" r="2.5" fill="var(--color-mark-dot)" />
    </svg>
  );
}

function MenuIcon({ open }: { open: boolean }) {
  if (open) {
    return (
      <svg
        className="ods-header__close-icon"
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        aria-hidden="true"
        focusable="false"
      >
        <path d="M1.414 1.414L18.586 18.586" stroke="currentColor" strokeWidth="2" />
        <path d="M18.586 1.414L1.414 18.586" stroke="currentColor" strokeWidth="2" />
      </svg>
    );
  }

  return (
    <span className="ods-header__bars" aria-hidden="true">
      <span className="ods-header__bar-line" />
      <span className="ods-header__bar-line" />
      <span className="ods-header__bar-line" />
    </span>
  );
}

/** サイト共通ヘッダー。SP ではメニューボタンで開閉する。 */
export function Header({
  brand,
  brandHref,
  showBrandIcon = false,
  items,
  action,
  defaultOpen = false,
  className,
  ...rest
}: HeaderProps) {
  const reactId = useId();
  const menuId = `ods-header-menu-${reactId.replace(/:/g, "")}`;
  const maskId = `ods-header-icon-${reactId.replace(/:/g, "")}`;
  const [open, setOpen] = useState(defaultOpen);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const openRef = useRef(open);
  const skipOpenFocusRef = useRef(defaultOpen);
  openRef.current = open;

  const closeMenu = (restoreFocus: boolean) => {
    setOpen(false);
    if (restoreFocus) {
      queueMicrotask(() => buttonRef.current?.focus());
    }
  };

  useLayoutEffect(() => {
    if (!open) return;

    const placeBackdrop = () => {
      const panel = panelRef.current;
      const backdrop = backdropRef.current;
      if (!panel || !backdrop) return;
      backdrop.style.top = `${panel.getBoundingClientRect().bottom}px`;
    };

    placeBackdrop();
    window.addEventListener("resize", placeBackdrop);
    return () => window.removeEventListener("resize", placeBackdrop);
  }, [open]);

  useEffect(() => {
    if (!open || !isSpViewport()) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu(true);
        return;
      }

      if (event.key !== "Tab") return;

      const panel = panelRef.current;
      const button = buttonRef.current;
      if (!panel || !button) return;

      const focusable = [
        button,
        ...panel.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"),
      ];
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const media = window.matchMedia("(width >= 769px)");
    const onViewportChange = () => {
      if (media.matches && openRef.current) {
        setOpen(false);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    media.addEventListener("change", onViewportChange);

    if (!skipOpenFocusRef.current) {
      const firstLink = panelRef.current?.querySelector<HTMLElement>("a[href]");
      firstLink?.focus();
    }
    skipOpenFocusRef.current = false;

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      media.removeEventListener("change", onViewportChange);
    };
  }, [open]);

  const onMenuButtonClick = () => {
    if (open) closeMenu(true);
    else setOpen(true);
  };

  const onPanelClick = (event: ReactMouseEvent<HTMLDivElement>) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    if (target.closest("a[href]")) closeMenu(false);
  };

  const brandContent = (
    <>
      {showBrandIcon ? <ServiceIcon maskId={maskId} /> : null}
      <span className="ods-header__brand-name">{brand}</span>
    </>
  );

  return (
    <header className={cx("ods-header", open && "ods-header--open", className)} {...rest}>
      <div className="ods-header__bar">
        {brandHref ? (
          <a className="ods-header__brand" href={brandHref}>
            {brandContent}
          </a>
        ) : (
          <p className="ods-header__brand">{brandContent}</p>
        )}

        <div ref={panelRef} className="ods-header__panel" id={menuId} onClick={onPanelClick}>
          <nav className="ods-header__nav">
            <ul className="ods-header__list">
              {items.map((item) => (
                <li key={`${item.href}-${item.label}`} className="ods-header__item">
                  <a
                    className={cx("ods-header__link", item.current && "ods-header__link--current")}
                    href={item.href}
                    aria-current={item.current ? "page" : undefined}
                  >
                    <span className="ods-header__link-label">{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          {action ? (
            <Button className="ods-header__action" href={action.href}>
              {action.label}
            </Button>
          ) : null}
        </div>

        <button
          ref={buttonRef}
          className="ods-header__menu-button"
          type="button"
          aria-expanded={open}
          aria-controls={menuId}
          aria-label={open ? "メニューを閉じる" : "メニューを開く"}
          onClick={onMenuButtonClick}
        >
          <MenuIcon open={open} />
        </button>
      </div>

      {open ? (
        <div
          ref={backdropRef}
          className="ods-header__backdrop"
          onClick={() => closeMenu(true)}
        />
      ) : null}
    </header>
  );
}
