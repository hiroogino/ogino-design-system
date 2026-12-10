// Stylelint のルールが、実際に違反を検出できるかを確かめる。
// test/stylelint/bad.css はわざと違反しているので、期待したルールがすべて出れば成功。
// （ルールの設定ミスで「何も検出しない」状態になっていないかを見るためのテスト）

import path from "node:path";
import { fileURLToPath } from "node:url";
import stylelint from "stylelint";
import config from "../stylelint.config.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const expected = [
  "color-function-alias-notation", // rgba(0, 0, 0, 0.5)
  "color-function-notation", //       rgba(0, 0, 0, 0.5)
  "color-no-hex", //                  #eda318
  "scale-unlimited/declaration-strict-value", // padding: 13px など
  "declaration-property-value-disallowed-list", // transition: color 0.31s、rgb(54 68 86)
  "media-feature-range-notation", //  (min-width: 768px)
];

const { results } = await stylelint.lint({
  files: path.join(root, "test/stylelint/bad.css"),
  config: { ...config, ignoreFiles: [] },
  cwd: root,
});

const found = new Set(results.flatMap((r) => r.warnings.map((w) => w.rule)));
const missing = expected.filter((rule) => !found.has(rule));

for (const rule of expected) console.log(`${found.has(rule) ? "検出" : "未検出"}: ${rule}`);

if (missing.length > 0) {
  console.error(`\n検出できなかったルール: ${missing.join(", ")}`);
  process.exit(1);
}
console.log("\nOK: 見本の違反をすべて検出しました");
