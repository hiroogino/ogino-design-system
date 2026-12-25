// Stylelint の設定。docs/ai-review-criteria.md の「CSS」の項目のうち、機械で検査できるものをルールにしている。
// 機械で検査できない項目（ネスト記法を使うこと、scroll() / view() を使うこと）は人のレビューで確認する。

// 生の値を書かず、トークン（var(--...)）を使わせるプロパティ
const colorProperties = [
  "color",
  "background-color",
  "border-color",
  "border-top-color",
  "border-right-color",
  "border-bottom-color",
  "border-left-color",
  "outline-color",
  "text-decoration-color",
  "fill",
  "stroke",
  "caret-color",
  "accent-color",
  "box-shadow",
  "text-shadow",
];

const tokenProperties = [
  // 余白
  "/^margin/",
  "/^padding/",
  "gap",
  "row-gap",
  "column-gap",
  "/^inset/",
  "top",
  "right",
  "bottom",
  "left",
  // 文字
  "font-size",
  "font-weight",
  "font-family",
  "line-height",
  "letter-spacing",
  // 角丸・線
  "/^border-.*radius$/",
  "border-radius",
  "border-width",
  "outline-width",
  // ドット柄などの背景画像（2026-12-19 H-9）
  "background-image",
  // モーション
  "transition-duration",
  "transition-delay",
  "transition-timing-function",
  "animation-duration",
  "animation-delay",
  "animation-timing-function",
];

/** @type {import("stylelint").Config} */
export default {
  extends: ["stylelint-config-standard"],
  plugins: ["stylelint-declaration-strict-value"],
  // build/ は自動生成（生の値を含むのが正しい）。test/stylelint/ は「違反する」見本で、
  // npm run test:lint-rules が個別に検査する。
  ignoreFiles: ["build/**", "node_modules/**", "storybook-static/**", "test/stylelint/**"],
  rules: {
    // --- 色 ---
    // カンマ区切りの rgba(0, 0, 0, 0.5) を禁止し、rgb(0 0 0 / 50%) に統一する
    "color-function-notation": "modern",
    "color-function-alias-notation": "without-alpha",
    "alpha-value-notation": "percentage",
    // 16進数の生の色、色名を禁止（色はトークンの var(--color-...) を使う）
    "color-no-hex": true,
    "color-named": "never",
    // rgb() / hsl() などの生の色の関数を禁止する。相対色（rgb(from var(--color-…) r g b / 50%)）は許可する
    "declaration-property-value-disallowed-list": {
      "/.*/": [String.raw`/\b(rgb|hsl|hwb|lab|lch|oklab|oklch)\((?!from\s)/`],
      // 省略形に直接書いた時間（0.31s）と、変化させるプロパティを指定しない all を禁止する
      "/^transition$/": [
        String.raw`/(^|\s)\.?\d+(\.\d+)?m?s(\s|$)/`,
        String.raw`/(?:^|[\s,])all(?:$|[\s,])/i`,
      ],
      "/^animation$/": [String.raw`/(^|\s)\.?\d+(\.\d+)?m?s(\s|$)/`],
      "transition-property": [String.raw`/(?:^|[\s,])all(?:$|[\s,])/i`],
    },

    // 部品クラスは ods- 接頭辞と BEM（ods-button--primary、ods-badge__dot）を許可する
    "selector-class-pattern": [
      "^[a-z][a-z0-9]*(?:-[a-z0-9]+)*(?:__[a-z0-9]+(?:-[a-z0-9]+)*)?(?:--[a-z0-9]+(?:-[a-z0-9]+)*)?$",
      {
        message: (selector) => `Expected class selector "${selector}" to be kebab-case or BEM`,
      },
    ],

    // --- メディアクエリー ---
    // @media (min-width: 768px) ではなく @media (width >= 768px)
    "media-feature-range-notation": "context",

    // --- 生の数値・色を禁止し、var() を促す ---
    "scale-unlimited/declaration-strict-value": [
      [...colorProperties, ...tokenProperties],
      {
        // 関数は原則禁止。トークンを使った計算（calc / clamp / min / max）、相対色、color-mix だけ許可する
        ignoreFunctions: false,
        ignoreValues: [
          // キーワードと 0（0 は単位がなく、生の数値にあたらない）
          "currentColor",
          "transparent",
          "inherit",
          "initial",
          "unset",
          "revert",
          "none",
          "auto",
          "normal",
          "0",
          String.raw`/^(calc|clamp|min|max)\(.*var\(--/`,
          String.raw`/^rgb\(from var\(--/`,
          String.raw`/^color-mix\(.*var\(--/`,
          // 背景画像は、トークンを使った radial-gradient（ドット柄）と url() だけ許可する
          String.raw`/^radial-gradient\([^;]*var\(--[^;]*\)$/`,
          String.raw`/^url\(/`,
        ],
        message: "生の値ではなくデザイントークン（var(--...)）を使う（${value}）。",
      },
    ],
  },
};
