import {
  useId,
  useState,
  type HTMLAttributes,
  type KeyboardEvent,
  type ReactNode,
} from "react";

export type TabsVariant = "nav" | "segment";

export type TabItem = {
  id: string;
  label: string;
  panel: ReactNode;
};

export type TabsProps = {
  /** nav は上部タブの形。segment は「PC」「スマホ」の形 */
  variant?: TabsVariant;
  items: TabItem[];
  /** 最初に選ぶ項目の id */
  defaultValue?: string;
  /** タブリストの名前 */
  label: string;
} & Omit<HTMLAttributes<HTMLDivElement>, "children">;

export type SegmentOption = {
  id: string;
  label: string;
};

export type SegmentedControlProps = {
  options: SegmentOption[];
  defaultValue?: string;
  value?: string;
  label: string;
  onChange?: (id: string) => void;
} & Omit<HTMLAttributes<HTMLDivElement>, "children" | "onChange">;

function cx(...parts: Array<string | undefined | false>): string {
  return parts.filter(Boolean).join(" ");
}

function moveIndex(current: number, key: string, length: number): number | null {
  if (key === "ArrowRight" || key === "ArrowDown") return (current + 1) % length;
  if (key === "ArrowLeft" || key === "ArrowUp") return (current - 1 + length) % length;
  if (key === "Home") return 0;
  if (key === "End") return length - 1;
  return null;
}

/** HTML / CSS / 表示結果などの切り替え。上部タブの形と「PC」「スマホ」の形。 */
export function Tabs({
  variant = "nav",
  items,
  defaultValue,
  label,
  className,
  ...rest
}: TabsProps) {
  const reactId = useId();
  const [value, setValue] = useState(defaultValue ?? items[0]?.id ?? "");
  const selected = items.find((item) => item.id === value) ?? items[0];

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const index = items.findIndex((item) => item.id === selected?.id);
    const next = moveIndex(index, event.key, items.length);
    if (next == null) return;
    event.preventDefault();
    const nextItem = items[next];
    setValue(nextItem.id);
    const button = event.currentTarget.querySelector<HTMLButtonElement>(`#${CSS.escape(`${reactId}-${nextItem.id}`)}`);
    button?.focus();
  };

  return (
    <div className={cx("ods-tabs", className)} {...rest}>
      <div
        className={variant === "segment" ? "ods-seg" : "ods-navtabs"}
        role="tablist"
        aria-label={label}
        onKeyDown={onKeyDown}
      >
        {items.map((item) => {
          const selectedItem = item.id === selected?.id;
          return (
            <button
              key={item.id}
              id={`${reactId}-${item.id}`}
              className={variant === "segment" ? "ods-seg__item" : "ods-navtab"}
              type="button"
              role="tab"
              aria-selected={selectedItem}
              aria-controls={`${reactId}-${item.id}-panel`}
              tabIndex={selectedItem ? 0 : -1}
              onClick={() => setValue(item.id)}
            >
              {item.label}
            </button>
          );
        })}
      </div>
      {selected ? (
        <div
          className="ods-tabs__panel"
          role="tabpanel"
          id={`${reactId}-${selected.id}-panel`}
          aria-labelledby={`${reactId}-${selected.id}`}
        >
          {selected.panel}
        </div>
      ) : null}
    </div>
  );
}

/** 「PC」「スマホ」など、押した項目を切り替える。タブパネルは持たない。 */
export function SegmentedControl({
  options,
  defaultValue,
  value,
  label,
  onChange,
  className,
  ...rest
}: SegmentedControlProps) {
  const [uncontrolled, setUncontrolled] = useState(defaultValue ?? options[0]?.id ?? "");
  const current = value ?? uncontrolled;

  return (
    <div className={cx("ods-seg", className)} role="group" aria-label={label} {...rest}>
      {options.map((option) => {
        const pressed = option.id === current;
        return (
          <button
            key={option.id}
            className="ods-seg__item"
            type="button"
            aria-pressed={pressed}
            onClick={() => {
              if (value == null) setUncontrolled(option.id);
              onChange?.(option.id);
            }}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
