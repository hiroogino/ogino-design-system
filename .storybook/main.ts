import type { StorybookConfig } from "@storybook/react-vite";

// Docs ページ（MDX）とコンポーネントのストーリーを拾う。
// 公開先は GitHub Pages のプロジェクトページ（/ogino-design-system/）。
// Storybook の出力は相対パスなので、サブパスに置いてもそのまま動く（base の指定は不要）。
const config: StorybookConfig = {
  stories: ["../stories/**/*.mdx", "../stories/**/*.stories.@(ts|tsx)"],
  addons: ["@storybook/addon-docs", "@storybook/addon-a11y"],
  framework: "@storybook/react-vite",
  core: { disableTelemetry: true },
  // サイドバーの並び順（Storybook 11 では main.ts に書く）
  storySorts: [
    {
      order: [
        "はじめに",
        "トークン",
        ["Colors", "Typography", "メディア本文", "Spacing・Radius・Motion", "Types"],
        "コンポーネント",
        ["Badge", "Button", "Card", "Chart", "CodeSnippet", "Footer", "Header", "Heading", "Hero", "Icon", "Link", "List", "SearchForm", "StudioBar", "Tabs"],
        "ガイド",
      ],
    },
  ],
};

export default config;
