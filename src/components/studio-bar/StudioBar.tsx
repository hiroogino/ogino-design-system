import { useEffect, useId, useRef, useState, type HTMLAttributes } from "react";
import { Button } from "../button/Button";

export type StudioBarItem = {
  id: string;
  label: string;
};

export type StudioBarProps = {
  /** 上部バー左の名前 */
  brand?: string;
  items: StudioBarItem[];
  defaultValue?: string;
  resetLabel?: string;
  exportLabel?: string;
  /** 最初から SP のプルダウンを開く。Storybook 用 */
  defaultOpen?: boolean;
  onChange?: (id: string) => void;
  onReset?: () => void;
  onExport?: () => void;
} & Omit<HTMLAttributes<HTMLElement>, "children" | "onChange">;

function cx(...parts: Array<string | undefined | false>): string {
  return parts.filter(Boolean).join(" ");
}

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      className="ods-studio-bar__chevron"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {open ? <path d="m6 15 6-6 6 6" /> : <path d="m6 9 6 6 6-6" />}
    </svg>
  );
}

/** CSSデザインスタジオの上部バー。デスクトップはタブ、SP は右端のプルダウン。 */
export function StudioBar({
  brand = "CSSデザインスタジオ",
  items,
  defaultValue,
  resetLabel = "リセット",
  exportLabel = "CSSを書き出す",
  defaultOpen = false,
  onChange,
  onReset,
  onExport,
  className,
  ...rest
}: StudioBarProps) {
  const reactId = useId();
  const menuId = `ods-studio-bar-menu-${reactId.replace(/:/g, "")}`;
  const [value, setValue] = useState(defaultValue ?? items[0]?.id ?? "");
  const [open, setOpen] = useState(defaultOpen);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const selected = items.find((item) => item.id === value) ?? items[0];

  const selectItem = (id: string) => {
    setValue(id);
    onChange?.(id);
    setOpen(false);
  };

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className={cx("ods-studio-bar", open && "ods-studio-bar--open", className)} {...rest}>
      <div className="ods-studio-bar__bar">
        <p className="ods-studio-bar__brand">
          <span className="ods-studio-bar__icon" aria-hidden="true">
            {"{}"}
          </span>
          {brand}
        </p>

        <div className="ods-studio-bar__nav ods-navtabs" role="tablist" aria-label="スタジオの画面">
          {items.map((item) => {
            const selectedItem = item.id === selected?.id;
            return (
              <button
                key={item.id}
                className="ods-navtab"
                type="button"
                role="tab"
                aria-selected={selectedItem}
                tabIndex={selectedItem ? 0 : -1}
                onClick={() => selectItem(item.id)}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <span className="ods-studio-bar__actions">
          <Button variant="secondary" onClick={onReset}>
            {resetLabel}
          </Button>
          <Button onClick={onExport}>{exportLabel}</Button>
        </span>

        <button
          ref={triggerRef}
          className="ods-studio-bar__trigger"
          type="button"
          aria-expanded={open}
          aria-controls={menuId}
          aria-label={open ? `${selected?.label ?? ""}、メニューを閉じる` : `${selected?.label ?? ""}、メニューを開く`}
          onClick={() => setOpen((current) => !current)}
        >
          {selected?.label}
          <Chevron open={open} />
        </button>
      </div>

      <div className="ods-studio-bar__menu" id={menuId} hidden={!open}>
        {items.map((item) => (
          <button
            key={item.id}
            className="ods-studio-bar__item"
            type="button"
            aria-selected={item.id === selected?.id}
            onClick={() => selectItem(item.id)}
          >
            {item.label}
          </button>
        ))}
        <div className="ods-studio-bar__menu-actions">
          <Button variant="secondary" width="full" onClick={onReset}>
            {resetLabel}
          </Button>
          <Button width="full" onClick={onExport}>
            {exportLabel}
          </Button>
        </div>
      </div>
    </header>
  );
}
