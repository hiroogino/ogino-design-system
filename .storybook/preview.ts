import type { Decorator, Preview } from "@storybook/react-vite";
import { themeNames } from "../build/ts/tokens";
// core を先に、theme を後に読み込む（theme の文字ロールが core の変数を参照するため）
import "../build/css/core.css";
import "../build/css/theme-portfolio.css";
import "./docs.css";

const defaultTheme = themeNames[0];

// テーマの切り替え: <html data-theme="..."> を書き換える。
// 新しいテーマを tokens/themes/ に足して、その CSS をここで読み込めば、ツールバーに自動で並ぶ。
document.documentElement.dataset.theme = defaultTheme;

const withTheme: Decorator = (Story, context) => {
  document.documentElement.dataset.theme = context.globals.theme ?? defaultTheme;
  return Story();
};

const preview: Preview = {
  decorators: [withTheme],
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
  },
  initialGlobals: { theme: defaultTheme },
  parameters: {
    layout: "padded",
  },
};

export default preview;
