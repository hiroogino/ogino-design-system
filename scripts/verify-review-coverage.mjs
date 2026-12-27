// 確認マトリクス（対象 × 観点）と判定結果が1対1でそろっているかを確かめる。
// AI の「全部確認した」という自己申告には頼らず、抜け・重複・未定義・根拠漏れ・不合格を機械的に検出する。
//
// 使い方:
//   node scripts/verify-review-coverage.mjs --matrix <matrix.json> --results <results.json>
//   npm run verify:review-coverage -- --results <results.json>
//
// 終了コード: 問題がなければ 0。抜け・重複・未定義・根拠漏れ・不合格・入力不正があれば 1。

import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const STATUSES = new Set(["pass", "fail", "na"]);

const isNonEmptyString = (value) => typeof value === "string" && value.trim() !== "";

const pairKey = (target, checkId) => `${target}\0${checkId}`;

const pairLabel = (target, checkId) => `${target} × ${checkId}`;

export function parseArgs(argv) {
  const args = { matrix: null, results: null, help: false };
  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i];
    if (token === "--help" || token === "-h") {
      args.help = true;
      continue;
    }
    if (token === "--matrix" || token === "--results") {
      const value = argv[i + 1];
      if (!value || value.startsWith("-")) {
        throw new Error(`${token} の値がありません`);
      }
      args[token.slice(2)] = value;
      i += 1;
      continue;
    }
    throw new Error(`不明な引数: ${token}`);
  }
  return args;
}

function collectIds(list, kind, errors) {
  if (!Array.isArray(list) || list.length === 0) {
    errors.push(`マトリクスの ${kind} が空、または配列ではありません`);
    return new Set();
  }
  const ids = new Set();
  for (const [index, item] of list.entries()) {
    const id = item && typeof item === "object" ? item.id : item;
    if (!isNonEmptyString(id)) {
      errors.push(`マトリクスの ${kind}[${index}] に id がありません`);
      continue;
    }
    if (ids.has(id)) errors.push(`マトリクスの ${kind} に重複した id があります: ${id}`);
    ids.add(id);
  }
  return ids;
}

export function normalizeMatrix(matrix) {
  const errors = [];
  if (!matrix || typeof matrix !== "object" || Array.isArray(matrix)) {
    return { errors: ["マトリクスはオブジェクトである必要があります"], targets: new Set(), checks: new Set(), expected: [] };
  }

  const targets = collectIds(matrix.targets, "targets", errors);
  const checks = collectIds(matrix.checks, "checks", errors);
  const expected = [];
  const seen = new Set();

  if (Array.isArray(matrix.combinations) && matrix.combinations.length > 0) {
    for (const [index, combo] of matrix.combinations.entries()) {
      const target = combo?.target;
      const checkId = combo?.checkId;
      if (!isNonEmptyString(target) || !isNonEmptyString(checkId)) {
        errors.push(`マトリクスの combinations[${index}] に target と checkId が必要です`);
        continue;
      }
      if (!targets.has(target)) errors.push(`マトリクスの combinations[${index}] の target が未定義です: ${target}`);
      if (!checks.has(checkId)) errors.push(`マトリクスの combinations[${index}] の checkId が未定義です: ${checkId}`);
      const key = pairKey(target, checkId);
      if (seen.has(key)) errors.push(`マトリクスの combinations に重複があります: ${pairLabel(target, checkId)}`);
      seen.add(key);
      expected.push({ target, checkId });
    }
  } else if (targets.size > 0 && checks.size > 0) {
    for (const target of targets) {
      for (const checkId of checks) expected.push({ target, checkId });
    }
  } else {
    errors.push("マトリクスに combinations、または targets と checks が必要です");
  }

  return { errors, targets, checks, expected };
}

export function verifyReviewCoverage(matrix, results) {
  const report = {
    missing: [],
    duplicate: [],
    unexpected: [],
    missingEvidence: [],
    fail: [],
    invalid: [],
    expectedCount: 0,
    resultCount: 0,
  };

  const normalized = normalizeMatrix(matrix);
  report.invalid.push(...normalized.errors);
  report.expectedCount = normalized.expected.length;

  if (!Array.isArray(results)) {
    report.invalid.push("判定結果は配列である必要があります");
    return report;
  }
  report.resultCount = results.length;

  const expectedKeys = new Set(normalized.expected.map((item) => pairKey(item.target, item.checkId)));
  const seen = new Map();

  for (const [index, row] of results.entries()) {
    if (!row || typeof row !== "object" || Array.isArray(row)) {
      report.invalid.push(`判定結果[${index}] がオブジェクトではありません`);
      continue;
    }

    const target = row.target;
    const checkId = row.checkId;
    const status = row.status;
    const label = pairLabel(String(target ?? ""), String(checkId ?? ""));

    if (!isNonEmptyString(target) || !isNonEmptyString(checkId)) {
      report.invalid.push(`判定結果[${index}] に target と checkId が必要です`);
      continue;
    }

    if (!STATUSES.has(status)) {
      report.invalid.push(`${label}: status は pass / fail / na のいずれかです（実際: ${JSON.stringify(status)}）`);
    }

    const targetKnown = normalized.targets.has(target);
    const checkKnown = normalized.checks.has(checkId);
    const key = pairKey(target, checkId);
    const comboKnown = expectedKeys.has(key);

    if (!targetKnown || !checkKnown || !comboKnown) {
      const reasons = [];
      if (!targetKnown) reasons.push(`未定義の target: ${target}`);
      if (!checkKnown) reasons.push(`未定義の checkId: ${checkId}`);
      if (targetKnown && checkKnown && !comboKnown) reasons.push("マトリクスにない組み合わせ");
      report.unexpected.push({ target, checkId, reasons, index });
    }

    const count = (seen.get(key) ?? 0) + 1;
    seen.set(key, count);
    if (count === 2) report.duplicate.push({ target, checkId });

    if (status === "pass" || status === "fail") {
      if (!isNonEmptyString(row.evidence)) {
        report.missingEvidence.push({ target, checkId, status, field: "evidence" });
      }
    } else if (status === "na") {
      if (!isNonEmptyString(row.reason)) {
        report.missingEvidence.push({ target, checkId, status, field: "reason" });
      }
    }

    if (status === "fail") {
      report.fail.push({
        target,
        checkId,
        evidence: isNonEmptyString(row.evidence) ? row.evidence.trim() : "",
      });
    }
  }

  for (const item of normalized.expected) {
    if (!seen.has(pairKey(item.target, item.checkId))) report.missing.push(item);
  }

  return report;
}

export function coverageFailed(report) {
  return (
    report.missing.length > 0 ||
    report.duplicate.length > 0 ||
    report.unexpected.length > 0 ||
    report.missingEvidence.length > 0 ||
    report.fail.length > 0 ||
    report.invalid.length > 0
  );
}

export function formatCoverageReport(report) {
  const lines = [];
  const failed = coverageFailed(report);

  lines.push(failed ? "確認抜け検証: 失敗" : "確認抜け検証: 成功");
  lines.push(
    `集計: 期待 ${report.expectedCount} 件 / 結果 ${report.resultCount} 件 / 抜け ${report.missing.length} / 重複 ${report.duplicate.length} / 未定義 ${report.unexpected.length} / 根拠漏れ ${report.missingEvidence.length} / 不合格 ${report.fail.length} / 入力不正 ${report.invalid.length}`,
  );

  if (report.invalid.length > 0) {
    lines.push("", "入力不正:");
    for (const message of report.invalid) lines.push(`  - ${message}`);
  }

  if (report.missing.length > 0) {
    lines.push("", "抜け（missing）: マトリクスにあるのに結果にない組み合わせ");
    for (const item of report.missing) lines.push(`  - ${pairLabel(item.target, item.checkId)}`);
  }

  if (report.duplicate.length > 0) {
    lines.push("", "重複（duplicate）: 同一 target + checkId が2回以上ある");
    for (const item of report.duplicate) lines.push(`  - ${pairLabel(item.target, item.checkId)}`);
  }

  if (report.unexpected.length > 0) {
    lines.push("", "未定義（unexpected）: マトリクスにない target / checkId / 組み合わせ");
    for (const item of report.unexpected) {
      lines.push(`  - ${pairLabel(item.target, item.checkId)} （${item.reasons.join("、")}）`);
    }
  }

  if (report.missingEvidence.length > 0) {
    lines.push("", "根拠漏れ: pass / fail は evidence、na は reason が必要");
    for (const item of report.missingEvidence) {
      lines.push(`  - ${pairLabel(item.target, item.checkId)} （status=${item.status}、${item.field} が空）`);
    }
  }

  if (report.fail.length > 0) {
    lines.push("", "不合格（fail）:");
    for (const item of report.fail) {
      const evidence = item.evidence ? ` … ${item.evidence}` : "";
      lines.push(`  - ${pairLabel(item.target, item.checkId)}${evidence}`);
    }
  }

  if (!failed) {
    lines.push("", `OK: 確認すべき組み合わせ ${report.expectedCount} 件と判定結果が1対1でそろい、fail は 0 件です`);
  }

  return lines.join("\n");
}

async function readJson(filePath) {
  const raw = await readFile(filePath, "utf8");
  try {
    return JSON.parse(raw);
  } catch (error) {
    throw new Error(`${filePath} を JSON として読めません: ${error.message}`);
  }
}

function printHelp() {
  console.log(`確認マトリクスと判定結果の1対1照合

使い方:
  node scripts/verify-review-coverage.mjs --matrix <matrix.json> --results <results.json>

省略時のマトリクス: docs/review-coverage-matrix.json
--results は必須です。コード判定の結果は npm run review:code で出せます。`);
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isMain) {
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
  try {
    const args = parseArgs(process.argv.slice(2));
    if (args.help) {
      printHelp();
      process.exit(0);
    }
    if (!args.results) {
      printHelp();
      console.error("\n--results が必要です");
      process.exit(1);
    }
    const matrixPath = path.resolve(root, args.matrix ?? "docs/review-coverage-matrix.json");
    const resultsPath = path.resolve(process.cwd(), args.results);
    const matrix = await readJson(matrixPath);
    const results = await readJson(resultsPath);
    const report = verifyReviewCoverage(matrix, results);
    const text = formatCoverageReport(report);
    if (coverageFailed(report)) {
      console.error(text);
      process.exit(1);
    }
    console.log(text);
  } catch (error) {
    console.error(error.message);
    process.exit(1);
  }
}
