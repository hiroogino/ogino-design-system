import type { ReactNode } from "react";

type TokenKind = "sel" | "prop" | "val" | "plain";

type Token = {
  kind: TokenKind;
  text: string;
};

function push(tokens: Token[], kind: TokenKind, text: string) {
  if (!text) return;
  const last = tokens[tokens.length - 1];
  if (last && last.kind === kind) last.text += text;
  else tokens.push({ kind, text });
}

function highlightCssDeclarations(tokens: Token[], text: string) {
  const parts = text.split(";");
  parts.forEach((part, index) => {
    const colon = part.indexOf(":");
    if (colon < 0) {
      push(tokens, "plain", part);
    } else {
      const lead = part.match(/^\s*/)?.[0] ?? "";
      push(tokens, "plain", lead);
      push(tokens, "prop", part.slice(lead.length, colon));
      push(tokens, "plain", ":");
      push(tokens, "val", part.slice(colon + 1));
    }
    if (index < parts.length - 1) push(tokens, "plain", ";");
  });
}

function highlightCssLine(tokens: Token[], line: string) {
  const trimmed = line.trim();
  if (!trimmed) {
    push(tokens, "plain", line);
    return;
  }

  const brace = line.indexOf("{");
  if (brace >= 0) {
    const lead = line.slice(0, brace);
    const selector = lead.trim();
    if (selector) {
      push(tokens, "plain", lead.slice(0, lead.indexOf(selector)));
      push(tokens, "sel", selector);
      push(tokens, "plain", lead.slice(lead.indexOf(selector) + selector.length));
    } else {
      push(tokens, "plain", lead);
    }
    push(tokens, "plain", "{");
    const rest = line.slice(brace + 1);
    const close = rest.lastIndexOf("}");
    if (close >= 0) {
      highlightCssDeclarations(tokens, rest.slice(0, close));
      push(tokens, "plain", rest.slice(close));
    } else {
      highlightCssDeclarations(tokens, rest);
    }
    return;
  }

  if (trimmed.includes(":")) {
    highlightCssDeclarations(tokens, line);
    return;
  }

  if (trimmed.startsWith("@") || trimmed.startsWith(".") || trimmed.startsWith("#")) {
    const lead = line.match(/^\s*/)?.[0] ?? "";
    push(tokens, "plain", lead);
    push(tokens, "sel", line.slice(lead.length));
    return;
  }

  push(tokens, "plain", line);
}

function highlightCss(code: string): Token[] {
  const tokens: Token[] = [];
  const lines = code.split("\n");
  lines.forEach((line, index) => {
    highlightCssLine(tokens, line);
    if (index < lines.length - 1) push(tokens, "plain", "\n");
  });
  return tokens;
}

function highlightHtml(code: string): Token[] {
  const tokens: Token[] = [];
  const pattern = /(<\/?)([A-Za-z][\w:-]*)([^>]*?)(\/?>)|([^<]+)/g;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(code))) {
    if (match[5] != null) {
      push(tokens, "plain", match[5]);
      continue;
    }

    push(tokens, "sel", match[1] + match[2]);
    const attrs = match[3] ?? "";
    const attrPattern = /([^\s=]+)(\s*=\s*)("[^"]*"|'[^']*'|[^\s>]+)?/g;
    let attrMatch: RegExpExecArray | null;
    let lastIndex = 0;
    while ((attrMatch = attrPattern.exec(attrs))) {
      push(tokens, "plain", attrs.slice(lastIndex, attrMatch.index));
      push(tokens, "prop", attrMatch[1]);
      if (attrMatch[2]) push(tokens, "plain", attrMatch[2]);
      if (attrMatch[3]) push(tokens, "val", attrMatch[3]);
      lastIndex = attrMatch.index + attrMatch[0].length;
    }
    push(tokens, "plain", attrs.slice(lastIndex));
    push(tokens, "sel", match[4]);
  }

  return tokens;
}

export function highlightCode(code: string, language: "css" | "html" | "plain"): ReactNode {
  const tokens =
    language === "css"
      ? highlightCss(code)
      : language === "html"
        ? highlightHtml(code)
        : [{ kind: "plain" as const, text: code }];

  return tokens.map((token, index) => {
    if (token.kind === "plain") return token.text;
    const className =
      token.kind === "sel" ? "ods-snippet__sel" : token.kind === "prop" ? "ods-snippet__prop" : "ods-snippet__val";
    return (
      <span key={`${token.kind}-${index}`} className={className}>
        {token.text}
      </span>
    );
  });
}
