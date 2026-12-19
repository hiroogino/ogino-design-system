// 生成した CSS の値が、元の JSON（core、themes、types）と一致しているかを確かめる（「値は変えない」の検査）。
// 値の形式の変換は ms→s、色の大文字 hex、cubicBezier→cubic-bezier()、参照→var(--...) だけ。

import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const readJson = async (p) => JSON.parse(await readFile(path.join(root, p), "utf8"));

const kebab = (s) => s.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();

function* leaves(node, trail = []) {
  if (node && typeof node === "object" && "$value" in node) {
    yield { trail, token: node };
    return;
  }
  for (const [k, v] of Object.entries(node ?? {})) {
    if (k.startsWith("$") || typeof v !== "object") continue;
    yield* leaves(v, [...trail, k]);
  }
}

function expectedCss(token) {
  const v = token.$value;
  if (typeof v === "string" && /^\{.+\}$/.test(v)) {
    return `var(--${v.slice(1, -1).split(".").map(kebab).join("-")})`;
  }
  switch (token.$type) {
    case "duration":
      return `${parseFloat(v) / 1000}s`;
    case "cubicBezier":
      return `cubic-bezier(${v.join(", ")})`;
    case "color":
      return v.toUpperCase();
    case "fontFamily":
      return v.map((f) => (/\s/.test(f) ? `'${f}'` : f)).join(", ");
    default:
      return String(v);
  }
}

function parseCss(css) {
  const map = new Map();
  for (const m of css.matchAll(/^\s*--([\w-]+):\s*(.+?);(?:\s*\/\*\*.*\*\/)?\s*$/gm)) map.set(m[1], m[2]);
  return map;
}

const checks = [
  ["tokens/core.json", "build/css/core.css"],
  ...(await readdir(path.join(root, "tokens/themes")))
    .filter((f) => f.endsWith(".json"))
    .map((f) => [`tokens/themes/${f}`, `build/css/theme-${f.replace(/\.json$/, "")}.css`]),
  ...(await readdir(path.join(root, "tokens/types")).catch(() => []))
    .filter((f) => f.endsWith(".json"))
    .map((f) => [`tokens/types/${f}`, `build/css/type-${f.replace(/\.json$/, "")}.css`]),
];

let count = 0;
const errors = [];
for (const [src, out] of checks) {
  const css = parseCss(await readFile(path.join(root, out), "utf8"));
  for (const { trail, token } of leaves(await readJson(src))) {
    const parts =
      token.$type === "typography"
        ? Object.entries(token.$value).map(([prop, value]) => ({
            name: [...trail, prop].map(kebab).join("-"),
            token: { $value: value, $type: prop === "fontFamily" ? "fontFamily" : "other" },
          }))
        : [{ name: trail.map(kebab).join("-"), token }];
    for (const part of parts) {
      count += 1;
      const want = expectedCss(part.token);
      const got = css.get(part.name);
      if (got !== want) errors.push(`${out}: --${part.name} は ${want} のはずが ${got ?? "（なし）"}`);
    }
  }
}

if (errors.length > 0) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log(`OK: ${count}個の値が元の JSON と一致しました`);
