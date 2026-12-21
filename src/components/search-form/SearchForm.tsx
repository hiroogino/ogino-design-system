import { useId, useState, type FormEvent, type HTMLAttributes } from "react";
import { Button } from "../button/Button";

export type SearchFormProps = {
  label?: string;
  placeholder?: string;
  submitLabel?: string;
  defaultValue?: string;
  /** 検索したあとの件数。渡すと結果の文を出す */
  resultCount?: number;
  /** 最初から結果を出すときに使う検索語 */
  resultQuery?: string;
  /** 入力欄にフォーカスの見た目を付ける。Storybook 用 */
  inputClassName?: string;
  onSearch?: (query: string) => void;
} & Omit<HTMLAttributes<HTMLFormElement>, "children" | "onSubmit">;

function SearchIcon() {
  return (
    <svg
      className="ods-search__icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  );
}

/** キーワード検索。入力欄と既存の Primary Button。 */
export function SearchForm({
  label = "キーワードで検索",
  placeholder = "例：グリッドレイアウト",
  submitLabel = "検索",
  defaultValue = "",
  resultCount,
  resultQuery,
  inputClassName,
  onSearch,
  className,
  ...rest
}: SearchFormProps) {
  const reactId = useId();
  const inputId = `ods-search-${reactId.replace(/:/g, "")}`;
  const [query, setQuery] = useState(defaultValue);
  const [submitted, setSubmitted] = useState(resultQuery ?? "");
  const [count, setCount] = useState(resultCount);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next = query.trim();
    setSubmitted(next);
    onSearch?.(next);
    if (resultCount != null) setCount(resultCount);
  };

  return (
    <form
      className={["ods-search", className].filter(Boolean).join(" ")}
      role="search"
      onSubmit={onSubmit}
      {...rest}
    >
      <label className="ods-search__label" htmlFor={inputId}>
        {label}
      </label>
      <div className="ods-search__row">
        <div className="ods-search__field">
          <SearchIcon />
          <input
            id={inputId}
            className={["ods-search__input", inputClassName].filter(Boolean).join(" ")}
            type="search"
            placeholder={placeholder}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>
        <Button type="submit">{submitLabel}</Button>
      </div>
      {submitted && count != null ? (
        <p className="ods-search__result">
          「<strong>{submitted}</strong>」の検索結果：<strong>{count}件</strong>
        </p>
      ) : null}
    </form>
  );
}
