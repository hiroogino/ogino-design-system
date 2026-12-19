// src/components/**/*.css をまとめて build/css/components.css を作る。
// 部品の見た目の正本は各部品の CSS。このファイルは配布用の生成物。

import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const srcDir = path.join(root, "src/components");
const outFile = path.join(root, "build/css/components.css");

async function collectCss(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries.sort((a, b) => a.name.localeCompare(b.name))) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await collectCss(full)));
    else if (entry.name.endsWith(".css")) files.push(full);
  }
  return files;
}

const files = await collectCss(srcDir);
if (files.length === 0) {
  console.error("src/components に CSS がありません");
  process.exit(1);
}

const parts = [
  "/**",
  " * 自動生成ファイル。直接編集しない。",
  " * 再生成: npm run build:components（元データは src/components 配下の CSS）",
  " */",
  "",
];

for (const file of files) {
  const rel = path.relative(root, file).replaceAll("\\", "/");
  const css = (await readFile(file, "utf8")).trimEnd();
  parts.push(`/* ${rel} */`, css, "");
}

await mkdir(path.dirname(outFile), { recursive: true });
await writeFile(outFile, `${parts.join("\n")}\n`);
console.log(`OK: ${files.length}件の CSS を build/css/components.css にまとめました`);
