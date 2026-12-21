import type { HTMLAttributes, ReactNode } from "react";

function cx(...parts: Array<string | undefined | false>): string {
  return parts.filter(Boolean).join(" ");
}

export type BulletListProps = {
  items: ReactNode[];
} & Omit<HTMLAttributes<HTMLUListElement>, "children">;

export type DescriptionItem = {
  term: string;
  description: string;
};

export type DescriptionListProps = {
  items: DescriptionItem[];
} & Omit<HTMLAttributes<HTMLDListElement>, "children">;

export type DateListItem = {
  date: string;
  text: string;
};

export type DateListProps = {
  items: DateListItem[];
} & Omit<HTMLAttributes<HTMLUListElement>, "children">;

/** 箇条書き。 */
export function BulletList({ items, className, ...rest }: BulletListProps) {
  return (
    <ul className={cx("ods-list", "ods-list--bullet", className)} {...rest}>
      {items.map((item, index) => (
        <li key={index} className="ods-list__item">
          {item}
        </li>
      ))}
    </ul>
  );
}

/** 項目と説明。PC は2列、SP は1列。 */
export function DescriptionList({ items, className, ...rest }: DescriptionListProps) {
  return (
    <dl className={cx("ods-list", "ods-list--desc", className)} {...rest}>
      {items.map((item) => (
        <div key={item.term} className="ods-list__pair">
          <dt className="ods-list__term">{item.term}</dt>
          <dd className="ods-list__detail">{item.description}</dd>
        </div>
      ))}
    </dl>
  );
}

/** 区切り線つきの日付一覧。 */
export function DateList({ items, className, ...rest }: DateListProps) {
  return (
    <ul className={cx("ods-list", "ods-list--date", className)} {...rest}>
      {items.map((item) => (
        <li key={`${item.date}-${item.text}`} className="ods-list__date-item">
          <time className="ods-list__date" dateTime={item.date}>
            {item.date}
          </time>
          <span className="ods-list__date-text">{item.text}</span>
        </li>
      ))}
    </ul>
  );
}
