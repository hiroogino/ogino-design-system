import { useState, type HTMLAttributes } from "react";
import { Button } from "../button/Button";
import { highlightCode } from "./highlight";

export type CodeSnippetLanguage = "css" | "html" | "plain";
export type CodeSnippetTitleKind = "heading" | "language";

export type CodeSnippetProps = {
  /** 見出し。作業ツールは「生成されたCSS」、メディアは言語名「CSS」「HTML」 */
  title: string;
  /** heading は日本語の見出し、language は等幅の言語名 */
  titleKind?: CodeSnippetTitleKind;
  /** 表示するコード */
  code: string;
  /** 色分けの種類 */
  language?: CodeSnippetLanguage;
  /** コピーボタンの文字 */
  copyLabel?: string;
  /** コピーボタンの読み上げ名 */
  copyAriaLabel?: string;
  /** 最初から「コピーしました」を出す。Storybook 用 */
  defaultCopied?: boolean;
} & Omit<HTMLAttributes<HTMLElement>, "title">;

function cx(...parts: Array<string | undefined | false>): string {
  return parts.filter(Boolean).join(" ");
}

/** 見出し（または言語名）とコピー、濃紺のコード表示。コピーは既存の Secondary Button。 */
export function CodeSnippet({
  title,
  titleKind = "heading",
  code,
  language = "plain",
  copyLabel = "コピー",
  copyAriaLabel,
  defaultCopied = false,
  className,
  ...rest
}: CodeSnippetProps) {
  const [copied, setCopied] = useState(defaultCopied);

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      const area = document.createElement("textarea");
      area.value = code;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.insetInlineStart = "-9999px";
      document.body.append(area);
      area.select();
      document.execCommand("copy");
      area.remove();
    }
    setCopied(true);
  };

  return (
    <figure className={cx("ods-snippet", className)} {...rest}>
      <figcaption className="ods-snippet__head">
        <p className={cx("ods-snippet__title", titleKind === "language" && "ods-snippet__title--lang")}>{title}</p>
        <span className="ods-snippet__actions">
          {copied ? (
            <span className="ods-snippet__status" role="status">
              コピーしました
            </span>
          ) : null}
          <Button variant="secondary" aria-label={copyAriaLabel ?? `${title}をコピー`} onClick={onCopy}>
            {copyLabel}
          </Button>
        </span>
      </figcaption>
      <pre className="ods-snippet__code" tabIndex={0}>
        <code>{highlightCode(code, language)}</code>
      </pre>
    </figure>
  );
}
