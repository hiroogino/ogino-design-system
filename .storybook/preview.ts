import type { Decorator, Preview } from "@storybook/react-vite";
import { themeNames, typeNames } from "../build/ts/tokens";
// core → theme → type → components の順に読み込む（theme の文字ロールが core の変数を参照するため）
import "../build/css/core.css";
import "../build/css/theme-portfolio.css";
// タイプ（media / portfolio / tool）。data-product-type を付けた要素にだけ効く
import "../build/css/type-media.css";
import "../build/css/type-portfolio.css";
import "../build/css/type-tool.css";
import "../build/css/components.css";
import "./docs.css";

const defaultTheme = themeNames[0];
const defaultProductType = typeNames.includes("media") ? "media" : typeNames[0];

// テーマの切り替え: <html data-theme="..."> を書き換える。
// 新しいテーマを tokens/themes/ に足して、その CSS をここで読み込めば、ツールバーに自動で並ぶ。
document.documentElement.dataset.theme = defaultTheme;
document.documentElement.dataset.productType = defaultProductType;

const withTheme: Decorator = (Story, context) => {
  document.documentElement.dataset.theme = context.globals.theme ?? defaultTheme;
  return Story();
};

const withProductType: Decorator = (Story, context) => {
  document.documentElement.dataset.productType = context.globals.productType ?? defaultProductType;
  return Story();
};

const preview: Preview = {
  decorators: [withTheme, withProductType],
  globalTypes: {
    theme: {
      description: "テーマ（data-theme）",
      toolbar: {
        title: "テーマ",
        icon: "paintbrush",
        items: themeNames.map((name) => ({ value: name, title: name })),
        dynamicTitle: true,
      },
    },
    productType: {
      description: "プロダクトタイプ（data-product-type）",
      toolbar: {
        title: "タイプ",
        icon: "component",
        items: typeNames.map((name) => ({ value: name, title: name })),
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { theme: defaultTheme, productType: defaultProductType },
  parameters: {
    layout: "padded",
    a11y: {
      test: "error",
    },
    viewport: {
      options: {
        sp390: {
          name: "SP 390px",
          styles: { width: "390px", height: "844px" },
          type: "mobile",
        },
        sp375: {
          name: "SP 375px",
          styles: { width: "375px", height: "667px" },
          type: "mobile",
        },
        mid820: {
          name: "中間 820px",
          styles: { width: "820px", height: "1180px" },
          type: "tablet",
        },
        pc1440: {
          name: "PC 1440px",
          styles: { width: "1440px", height: "900px" },
          type: "desktop",
        },
      },
    },
  },
};

export default preview;
