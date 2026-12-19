// トークン生成スクリプト（Style Dictionary v5）
//
// 入力:  tokens/core.json（全アプリ共通）、tokens/themes/*.json（アプリごとのテーマ）、
//        tokens/types/*.json（プロダクトの3タイプ media / portfolio / tool。2026-12-19 H-9 で追加）
// 出力:  build/css/core.css、build/css/theme-<名前>.css、build/css/type-<名前>.css、build/ts/tokens.ts
//
// テーマを足すときは tokens/themes/ に JSON を1つ置くだけでよい（このファイルは触らない）。
// タイプの JSON も同じで、tokens/types/ に置けば build/css/type-<名前>.css が出る。
// テーマ JSON は core のトークンを {font.size.84} のように参照できる。

import { readdir, mkdir, writeFile, rm } from "node:fs/promises";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import StyleDictionary from "style-dictionary";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const rel = (p) => path.join(root, p);

// ---- 共通設定 ----------------------------------------------------------

// 色は元の JSON どおりの大文字 hex（#EDA318）を保つ。透明度つきのときだけ rgb() の空白区切り。
StyleDictionary.registerTransform({
  name: "ds/color/css",
  type: "value",
  filter: (token) => token.$type === "color",
  transform: (token) => {
    const v = String(token.$value).trim();
    if (/^#[0-9a-f]{6}$/i.test(v)) return v.toUpperCase();
    if (/^#[0-9a-f]{3}$/i.test(v)) {
      return ("#" + [...v.slice(1)].map((c) => c + c).join("")).toUpperCase();
    }
    throw new Error(`ds/color/css: 未対応の色の書き方です: ${v}（${token.path.join(".")}）`);
  },
});

StyleDictionary.registerFileHeader({
  name: "ds/header",
  fileHeader: () => [
    "自動生成ファイル。直接編集しない。",
    "再生成: npm run build:tokens（元データは tokens/ の JSON）",
  ],
});

// px は rem に変換しない（カンプの値のまま出す）。時間は s、行間は無単位、字間は em のまま。
const transforms = [
  "attribute/cti",
  "name/kebab",
  "time/seconds",
  "fontFamily/css",
  "cubicBezier/css",
  "ds/color/css",
];

// typography（複合トークン）は fontFamily / fontSize ... の個別トークンに分けて出す。
// Style Dictionary 標準の expand は fontFamily の参照を値に展開してしまい、CSS の
// var(--font-family-jp) が失われる。参照を残したまま分けるため、自前の前処理を使う。
const TYPOGRAPHY_PARTS = {
  fontFamily: "fontFamily",
  fontWeight: "fontWeight",
  fontSize: "dimension",
  lineHeight: "number",
  letterSpacing: "dimension",
};

function splitTypography(node) {
  if (node === null || typeof node !== "object" || Array.isArray(node)) return node;
  if (node.$type === "typography" && node.$value && typeof node.$value === "object") {
    // filePath / isSource は読み込み時に付く印。分けたトークンにも引き継ぐ。
    const meta = { filePath: node.filePath, isSource: node.isSource };
    const group = node.$description ? { $description: node.$description } : {};
    for (const [prop, $value] of Object.entries(node.$value)) {
      const $type = TYPOGRAPHY_PARTS[prop];
      if (!$type) throw new Error(`typography の未対応のプロパティ: ${prop}`);
      group[prop] = {
        $value,
        $type,
        ...(node.$description ? { $description: node.$description } : {}),
        ...meta,
      };
    }
    return group;
  }
  return Object.fromEntries(Object.entries(node).map(([k, v]) => [k, splitTypography(v)]));
}

StyleDictionary.registerPreprocessor({
  name: "ds/typography-split",
  preprocessor: (dictionary) => splitTypography(dictionary),
});

const baseConfig = {
  usesDtcg: true,
  preprocessors: ["ds/typography-split"],
  log: { verbosity: "silent", warnings: "warn", errors: { brokenReferences: "throw" } },
};

// 参照は CSS 変数の var(--...) のまま出す。テーマが core の変数を参照しても値を複製しない。
const keepReferences = () => true;

// ---- 入力の探索 ---------------------------------------------------------

const themeDir = rel("tokens/themes");
const themeNames = (await readdir(themeDir))
  .filter((f) => f.endsWith(".json"))
  .map((f) => f.replace(/\.json$/, ""))
  .sort();

if (themeNames.length === 0) throw new Error("tokens/themes/ にテーマの JSON がありません");

const typeDir = rel("tokens/types");
const typeNames = fs.existsSync(typeDir)
  ? (await readdir(typeDir)).filter((f) => f.endsWith(".json")).map((f) => f.replace(/\.json$/, "")).sort()
  : [];

await mkdir(rel("build/css"), { recursive: true });
// 削除したテーマの CSS が build/ に残らないようにする
for (const f of await readdir(rel("build/css"))) {
  const m = f.match(/^theme-(.+)\.css$/);
  if (m && !themeNames.includes(m[1])) await rm(rel(`build/css/${f}`));
}
for (const f of await readdir(rel("build/css"))) {
  const m = f.match(/^type-(.+)\.css$/);
  if (m && !typeNames.includes(m[1])) await rm(rel(`build/css/${f}`));
}
await mkdir(rel("build/ts"), { recursive: true });

// ---- core ---------------------------------------------------------------

const coreSd = new StyleDictionary({
  ...baseConfig,
  source: [rel("tokens/core.json")],
  platforms: {
    css: {
      transforms,
      buildPath: rel("build/css") + path.sep,
      files: [
        {
          destination: "core.css",
          format: "css/variables",
          options: {
            selector: ":root",
            outputReferences: keepReferences,
            fileHeader: "ds/header",
          },
        },
      ],
    },
  },
});
await coreSd.buildAllPlatforms();

// ---- テーマ（1テーマごとに core を読み込んで参照を解決する）------------------

const themeSds = {};
for (const name of themeNames) {
  const sd = new StyleDictionary({
    ...baseConfig,
    include: [rel("tokens/core.json")],
    source: [rel(`tokens/themes/${name}.json`)],
    platforms: {
      css: {
        transforms,
        buildPath: rel("build/css") + path.sep,
        files: [
          {
            destination: `theme-${name}.css`,
            format: "css/variables",
            // そのテーマのトークンだけを出す（core は core.css にある）
            filter: (token) => token.isSource === true,
            options: {
              // :where(:root) は詳細度が 0。テーマを1つだけ読み込むアプリは :root に効き、
              // 複数テーマを使うアプリは [data-theme] を付けた要素が必ず勝つ。
              selector: `:where(:root), [data-theme="${name}"]`,
              outputReferences: keepReferences,
              fileHeader: "ds/header",
            },
          },
        ],
      },
    },
  });
  await sd.buildAllPlatforms();
  themeSds[name] = sd;
}

// ---- タイプ（1タイプごとに core とテーマを読み込んで参照を解決する）-----------
// タイプは色を持たないので、参照先の色はテーマから解決する。テーマが複数あるときは
// 名前順の先頭を使う。タイプの CSS は [data-product-type] を付けた要素にだけ効かせる。

const typeSds = {};
for (const name of typeNames) {
  const sd = new StyleDictionary({
    ...baseConfig,
    include: [rel("tokens/core.json"), ...themeNames.map((n) => rel(`tokens/themes/${n}.json`))],
    source: [rel(`tokens/types/${name}.json`)],
    platforms: {
      css: {
        transforms,
        buildPath: rel("build/css") + path.sep,
        files: [
          {
            destination: `type-${name}.css`,
            format: "css/variables",
            filter: (token) => token.isSource === true,
            options: {
              selector: `[data-product-type="${name}"]`,
              outputReferences: keepReferences,
              fileHeader: "ds/header",
            },
          },
        ],
      },
    },
  });
  await sd.buildAllPlatforms();
  typeSds[name] = sd;
}

// ---- TypeScript ---------------------------------------------------------

const isIdentifier = (k) => /^[A-Za-z_$][A-Za-z0-9_$]*$/.test(k);
const keyOf = (k) => (isIdentifier(k) ? k : JSON.stringify(k));

function nest(tokens, leaf) {
  const tree = {};
  for (const token of tokens) {
    let node = tree;
    token.path.forEach((key, i) => {
      if (i === token.path.length - 1) {
        node[key] = leaf(token);
      } else {
        node = node[key] ??= {};
      }
    });
  }
  return tree;
}

function print(node, indent = 0) {
  const pad = "  ".repeat(indent);
  if (node === null || typeof node !== "object") return JSON.stringify(node);
  const lines = Object.entries(node).map(
    ([k, v]) => `${pad}  ${keyOf(k)}: ${print(v, indent + 1)},`,
  );
  return `{\n${lines.join("\n")}\n${pad}}`;
}

async function sourceTokens(sd) {
  const dictionary = await sd.getPlatformTokens("css");
  return dictionary.allTokens.filter((t) => t.isSource === true);
}

const coreTokens = await sourceTokens(coreSd);
const themeTokens = {};
for (const name of themeNames) themeTokens[name] = await sourceTokens(themeSds[name]);
const typeTokens = {};
for (const name of typeNames) typeTokens[name] = await sourceTokens(typeSds[name]);

const value = (t) => t.$value;
const cssVar = (t) => `var(--${t.name})`;

const section = (title, build) =>
  `\n// ---- ${title} ${"-".repeat(Math.max(3, 60 - title.length))}\n${build}`;

const ts = [
  "// 自動生成ファイル。直接編集しない。",
  "// 再生成: npm run build:tokens（元データは tokens/ の JSON）",
  "//",
  "// *Values: CSS と同じ形式の値（行間は無単位、字間は em、時間は s、色は大文字 hex）。",
  "// *Vars:   対応する CSS 変数への参照（var(--...)）。スタイルには生の値ではなくこちらを使う。",
  section(
    "core（全アプリ共通）",
    [
      `export const coreValues = ${print(nest(coreTokens, value))} as const;`,
      `export const coreVars = ${print(nest(coreTokens, cssVar))} as const;`,
    ].join("\n\n"),
  ),
  section(
    "theme（アプリごと）",
    [
      `export const themeValues = ${print(
        Object.fromEntries(themeNames.map((n) => [n, nest(themeTokens[n], value)])),
      )} as const;`,
      `export const themeVars = ${print(
        Object.fromEntries(themeNames.map((n) => [n, nest(themeTokens[n], cssVar)])),
      )} as const;`,
    ].join("\n\n"),
  ),
  section(
    "type（プロダクトの3タイプ）",
    [
      `export const typeValues = ${print(
        Object.fromEntries(typeNames.map((n) => [n, nest(typeTokens[n], value)])),
      )} as const;`,
      `export const typeVars = ${print(
        Object.fromEntries(typeNames.map((n) => [n, nest(typeTokens[n], cssVar)])),
      )} as const;`,
    ].join("\n\n"),
  ),
  section(
    "型",
    [
      `export type ThemeName = keyof typeof themeValues;`,
      `export type CoreValues = typeof coreValues;`,
      `export type CoreVars = typeof coreVars;`,
      `export type ThemeValues<T extends ThemeName = ThemeName> = (typeof themeValues)[T];`,
      `export type ThemeVars<T extends ThemeName = ThemeName> = (typeof themeVars)[T];`,
      `export const themeNames = ${JSON.stringify(themeNames)} as const satisfies readonly ThemeName[];`,
      `export type ProductTypeName = keyof typeof typeValues;`,
      `export type TypeValues<T extends ProductTypeName = ProductTypeName> = (typeof typeValues)[T];`,
      `export type TypeVars<T extends ProductTypeName = ProductTypeName> = (typeof typeVars)[T];`,
      `export const typeNames = ${JSON.stringify(typeNames)} as const satisfies readonly ProductTypeName[];`,
    ].join("\n"),
  ),
].join("\n");

await writeFile(rel("build/ts/tokens.ts"), ts + "\n");

console.log(
  `生成しました: core ${coreTokens.length}個、テーマ ${themeNames
    .map((n) => `${n} ${themeTokens[n].length}個`)
    .join("、")}`,
);
