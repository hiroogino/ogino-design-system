// DESIGN.md 8章のうち、数値・コードで OK / NG を決められる観点を、リポジトリの実ファイルから判定する。
// 判定結果は verify-review-coverage.mjs に渡せる JSON 配列で出す。
//
// 使い方:
//   node scripts/run-code-review.mjs
//   node scripts/run-code-review.mjs --out review-results.json --verify
//   npm run review:code
//   npm run review:code -- --verify

import { spawn } from "node:child_process";
import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import stylelint from "stylelint";
import stylelintConfig from "../stylelint.config.mjs";
import {
  coverageFailed,
  formatCoverageReport,
  normalizeMatrix,
  verifyReviewCoverage,
} from "./verify-review-coverage.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const RAW_VALUE_PATTERNS = [
  { name: "hex", pattern: /#(?:[0-9A-Fa-f]{3,4}|[0-9A-Fa-f]{6}|[0-9A-Fa-f]{8})\b/g },
  { name: "css-unit", pattern: /(?<![A-Za-z0-9_-])\d+(?:\.\d+)?(?:px|rem|em|ms|s)\b/gi },
  { name: "rgb-hsl", pattern: /\b(?:rgba?|hsla?)\(\s*\d/gi },
];

function parseArgs(argv) {
  const args = { matrix: null, out: null, verify: false, help: false };
  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i];
    if (token === "--help" || token === "-h") {
      args.help = true;
      continue;
    }
    if (token === "--verify") {
      args.verify = true;
      continue;
    }
    if (token === "--matrix" || token === "--out") {
      const value = argv[i + 1];
      if (!value || value.startsWith("-")) throw new Error(`${token} の値がありません`);
      args[token.slice(2)] = value;
      i += 1;
      continue;
    }
    throw new Error(`不明な引数: ${token}`);
  }
  return args;
}

function printHelp() {
  console.log(`コードから判定できるレビュー観点を実行し、判定結果 JSON を出す

使い方:
  node scripts/run-code-review.mjs [--matrix <matrix.json>] [--out <results.json>] [--verify]

省略時のマトリクス: docs/review-coverage-matrix.json
--out を省略すると標準出力へ JSON を書く。--verify を付けると、続けて1対1照合する。`);
}

async function collectCss(targetPath) {
  const full = path.join(root, targetPath);
  const stats = await readdir(full, { withFileTypes: true }).catch(() => null);
  if (!stats) return [targetPath];

  const files = [];
  async function walk(dir) {
    const entries = await readdir(dir, { withFileTypes: true });
    for (const entry of entries.sort((a, b) => a.name.localeCompare(b.name))) {
      const next = path.join(dir, entry.name);
      if (entry.isDirectory()) await walk(next);
      else if (entry.name.endsWith(".css")) files.push(path.relative(root, next).replaceAll("\\", "/"));
    }
  }
  await walk(full);
  return files;
}

function stripCssComments(css) {
  return css.replace(/\/\*[\s\S]*?\*\//g, (block) => block.replace(/[^\n]/g, " "));
}

function findLineHits(text, regex) {
  const hits = [];
  const lines = text.split(/\r?\n/);
  for (const [index, line] of lines.entries()) {
    regex.lastIndex = 0;
    if (regex.test(line)) hits.push({ line: index + 1, text: line.trim() });
  }
  return hits;
}

function result(target, checkId, status, evidence, reason) {
  const row = { target, checkId, status, evidence };
  if (reason) row.reason = reason;
  return row;
}

async function checkRawValues(target) {
  const filePath = target.path ?? target.id;
  const text = await readFile(path.join(root, filePath), "utf8");
  const hits = [];
  for (const { name, pattern } of RAW_VALUE_PATTERNS) {
    for (const hit of findLineHits(text, pattern)) {
      hits.push(`${filePath}:${hit.line} [${name}] ${hit.text}`);
    }
  }
  if (hits.length > 0) {
    return result(target.id, "no-raw-values", "fail", hits.join(" / "));
  }
  return result(
    target.id,
    "no-raw-values",
    "pass",
    `${filePath} を走査し、色の hex、px、rem、em、秒数、生の rgb/hsl は見つからなかった`,
  );
}

function lineHasTransitionAll(line) {
  const match = line.match(/transition(?:-property)?\s*:\s*([^;{}]+)/i);
  if (!match) return false;
  return /(?:^|[\s,])all(?:$|[\s,])/i.test(match[1]);
}

async function checkCssPattern(target, checkId, matcher, passMessage) {
  const files = target.kind === "css" ? [target.path ?? target.id] : await collectCss(target.path ?? target.id);
  if (files.length === 0) {
    return result(target.id, checkId, "fail", `${target.path ?? target.id} に CSS ファイルがありません`);
  }
  const hits = [];
  for (const file of files) {
    const css = stripCssComments(await readFile(path.join(root, file), "utf8"));
    const lines = css.split(/\r?\n/);
    for (const [index, line] of lines.entries()) {
      let hit = false;
      if (typeof matcher === "function") hit = matcher(line);
      else {
        matcher.lastIndex = 0;
        hit = matcher.test(line);
      }
      if (hit) hits.push(`${file}:${index + 1} ${line.trim()}`);
    }
  }
  if (hits.length > 0) return result(target.id, checkId, "fail", hits.join(" / "));
  return result(target.id, checkId, "pass", `${passMessage}（${files.length} ファイル）`);
}

async function checkStylelint(target) {
  const files = target.kind === "css" ? [target.path ?? target.id] : await collectCss(target.path ?? target.id);
  if (files.length === 0) {
    return result(target.id, "stylelint", "fail", `${target.path ?? target.id} に CSS ファイルがありません`);
  }
  const { results } = await stylelint.lint({
    files: files.map((file) => path.join(root, file)),
    // 確認対象として明示したファイルは、lint:css の ignore に入っていても検査する
    config: { ...stylelintConfig, ignoreFiles: [] },
    cwd: root,
  });
  const warnings = results.flatMap((item) =>
    item.warnings.map((warning) => `${path.relative(root, item.source ?? "").replaceAll("\\", "/")}:${warning.line} ${warning.rule} ${warning.text}`),
  );
  if (warnings.length > 0) return result(target.id, "stylelint", "fail", warnings.join(" / "));
  return result(target.id, "stylelint", "pass", `Stylelint が ${files.length} ファイルで違反 0 件`);
}

function runNodeScript(script) {
  return new Promise((resolve) => {
    const child = spawn(process.execPath, [path.join(root, script)], { cwd: root });
    let stdout = "";
    let stderr = "";
    child.stdout.on("data", (chunk) => {
      stdout += chunk;
    });
    child.stderr.on("data", (chunk) => {
      stderr += chunk;
    });
    child.on("close", (code) => {
      resolve({ code: code ?? 1, stdout: stdout.trim(), stderr: stderr.trim() });
    });
  });
}

async function checkTokenMatch(target) {
  const outcome = await runNodeScript("scripts/check-values.mjs");
  const evidence = outcome.stdout || outcome.stderr || `check-values.mjs が終了コード ${outcome.code} で終わりました`;
  if (outcome.code === 0) return result(target.id, "token-css-match", "pass", evidence);
  return result(target.id, "token-css-match", "fail", evidence);
}

const CHECKS = {
  "no-raw-values": (target) => checkRawValues(target),
  "no-transition-all": (target) =>
    checkCssPattern(
      target,
      "no-transition-all",
      lineHasTransitionAll,
      "transition / transition-property の all は見つからなかった",
    ),
  "no-body-auto-phrase": (target) =>
    checkCssPattern(
      target,
      "no-body-auto-phrase",
      /word-break\s*:\s*auto-phrase\b/i,
      "word-break: auto-phrase は見つからなかった",
    ),
  "no-primitive-color": (target) =>
    checkCssPattern(
      target,
      "no-primitive-color",
      /var\(\s*--color-primitive-/i,
      "primitive 色の直接参照は見つからなかった",
    ),
  stylelint: (target) => checkStylelint(target),
  "token-css-match": (target) => checkTokenMatch(target),
};

export async function runCodeReview(matrix) {
  const normalized = normalizeMatrix(matrix);
  if (normalized.errors.length > 0) {
    throw new Error(`マトリクスが不正です:\n${normalized.errors.join("\n")}`);
  }

  const targets = new Map(
    (matrix.targets ?? []).map((item) => {
      const target = typeof item === "string" ? { id: item, path: item } : item;
      return [target.id, target];
    }),
  );

  const results = [];
  for (const combo of normalized.expected) {
    const target = targets.get(combo.target);
    const run = CHECKS[combo.checkId];
    if (!target) {
      results.push(result(combo.target, combo.checkId, "fail", `マトリクスの target 定義がありません: ${combo.target}`));
      continue;
    }
    if (!run) {
      results.push(
        result(
          combo.target,
          combo.checkId,
          "na",
          `${combo.checkId} はこのランナーではコード判定しない`,
          "コード判定ランナーに未実装の観点。人がレビューする",
        ),
      );
      continue;
    }
    if (combo.checkId === "no-raw-values" && target.kind && target.kind !== "markdown") {
      results.push(
        result(combo.target, combo.checkId, "na", "Markdown 以外には適用しない", "この観点は DESIGN.md など Markdown 向け"),
      );
      continue;
    }
    results.push(await run(target));
  }
  return results;
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isMain) {
  try {
    const args = parseArgs(process.argv.slice(2));
    if (args.help) {
      printHelp();
      process.exit(0);
    }
    const matrixPath = path.resolve(root, args.matrix ?? "docs/review-coverage-matrix.json");
    const matrix = JSON.parse(await readFile(matrixPath, "utf8"));
    const results = await runCodeReview(matrix);
    const json = `${JSON.stringify(results, null, 2)}\n`;
    if (args.out) await writeFile(path.resolve(process.cwd(), args.out), json, "utf8");
    else if (!args.verify) process.stdout.write(json);

    const failedRows = results.filter((row) => row.status === "fail");
    if (args.verify) {
      const report = verifyReviewCoverage(matrix, results);
      const text = formatCoverageReport(report);
      if (coverageFailed(report)) {
        if (!args.out) process.stderr.write(`${json}\n`);
        console.error(text);
        process.exit(1);
      }
      if (args.out) console.error(`判定結果を ${args.out} に書きました`);
      console.log(text);
    } else if (failedRows.length > 0) {
      process.exit(1);
    }
  } catch (error) {
    console.error(error.message);
    process.exit(1);
  }
}
