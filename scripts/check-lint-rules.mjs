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
  "declaration-property-value-disallowed-list", // transition: color 0.31s、rgb(54 68 86)、transition: all
  "media-feature-range-notation", //  (min-width: 768px)
];

// ルール名だけでは、transition: all の禁止が効いているかを区別できない。
// 見本の該当宣言が、同じルールで個別に検出されることを確かめる。
const expectedDisallowed = [
  { selector: ".e", prop: "transition", value: "color 0.31s" },
  { selector: ".f", prop: "background-color", value: "rgb(54 68 86)" },
  { selector: ".k", prop: "transition", value: "all" },
  { selector: ".l", prop: "transition-property", value: "all" },
  { selector: ".m", prop: "transition", value: "opacity var(--motion-duration-hover), all" },
  { selector: ".n", prop: "transition-property", value: "transform, ALL" },
];

const { results } = await stylelint.lint({
  files: path.join(root, "test/stylelint/bad.css"),
  config: { ...config, ignoreFiles: [] },
  cwd: root,
});

const warnings = results.flatMap((r) => r.warnings);
const found = new Set(warnings.map((w) => w.rule));
const missing = expected.filter((rule) => !found.has(rule));

for (const rule of expected) console.log(`${found.has(rule) ? "検出" : "未検出"}: ${rule}`);

const missingDisallowed = expectedDisallowed.filter(
  (item) =>
    !warnings.some(
      (w) =>
        w.rule === "declaration-property-value-disallowed-list" &&
        w.text.includes(`Disallowed value "${item.value}" for property "${item.prop}"`),
    ),
);

for (const item of expectedDisallowed) {
  const hit = !missingDisallowed.includes(item);
  console.log(`${hit ? "検出" : "未検出"}: ${item.selector} { ${item.prop}: ${item.value} }`);
}

if (missing.length > 0 || missingDisallowed.length > 0) {
  if (missing.length > 0) console.error(`\n検出できなかったルール: ${missing.join(", ")}`);
  if (missingDisallowed.length > 0) {
    console.error(
      `\n検出できなかった宣言: ${missingDisallowed.map((item) => `${item.selector} ${item.prop}`).join(", ")}`,
    );
  }
  process.exit(1);
}
console.log("\nOK: 見本の違反をすべて検出しました");
