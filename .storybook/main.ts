import type { StorybookConfig } from "@storybook/react-vite";

// Docs ページ（MDX）と、これから人が書くコンポーネントのストーリーを拾う。
// 公開先は GitHub Pages のプロジェクトページ（/ogino-design-system/）。
// Storybook の出力は相対パスなので、サブパスに置いてもそのまま動く（base の指定は不要）。
const config: StorybookConfig = {
  stories: ["../stories/**/*.mdx", "../stories/**/*.stories.@(ts|tsx)"],
  addons: ["@storybook/addon-docs"],
  framework: "@storybook/react-vite",
  core: { disableTelemetry: true },
  // サイドバーの並び順（Storybook 11 では main.ts に書く）
  storySorts: [{ order: ["はじめに", "トークン", ["Colors", "Typography", "Spacing・Radius・Motion", "Types"], "ガイド"] }],
};

export default config;
