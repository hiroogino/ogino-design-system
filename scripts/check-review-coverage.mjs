// 確認抜け検証スクリプトが、正常系と異常系を正しく判定できるかを確かめる。
// フィクスチャは test/review-coverage/ にある。
// あわせて、コード判定ランナーが実ファイルの違反を検出できるかも見る。

import { spawn } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { runCodeReview } from "./run-code-review.mjs";
import { coverageFailed, verifyReviewCoverage } from "./verify-review-coverage.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const verifyScript = path.join(root, "scripts/verify-review-coverage.mjs");
const matrix = path.join(root, "test/review-coverage/matrix.json");

function runVerify(resultsFile) {
  return new Promise((resolve) => {
    const child = spawn(
      process.execPath,
      [verifyScript, "--matrix", matrix, "--results", path.join(root, "test/review-coverage", resultsFile)],
      { cwd: root },
    );
    let stdout = "";
    let stderr = "";
    child.stdout.on("data", (chunk) => {
      stdout += chunk;
    });
    child.stderr.on("data", (chunk) => {
      stderr += chunk;
    });
    child.on("close", (code) => {
      resolve({ code: code ?? 1, output: `${stdout}${stderr}` });
    });
  });
}

const cases = [
  {
    name: "正常系: 全件1対1一致で pass / na",
    file: "results-ok.json",
    expectCode: 0,
    expectIncludes: ["確認抜け検証: 成功", "fail は 0 件"],
  },
  {
    name: "異常系: 抜け（missing）",
    file: "results-missing.json",
    expectCode: 1,
    expectIncludes: ["抜け（missing）", "beta × rule-a"],
  },
  {
    name: "異常系: 重複（duplicate）",
    file: "results-duplicate.json",
    expectCode: 1,
    expectIncludes: ["重複（duplicate）", "alpha × rule-a"],
  },
  {
    name: "異常系: 未定義ID（unexpected）",
    file: "results-unexpected.json",
    expectCode: 1,
    expectIncludes: ["未定義（unexpected）", "gamma × rule-a", "alpha × rule-z"],
  },
  {
    name: "異常系: 根拠漏れ",
    file: "results-missing-evidence.json",
    expectCode: 1,
    expectIncludes: ["根拠漏れ", "evidence が空", "reason が空"],
  },
  {
    name: "異常系: fail 混入",
    file: "results-fail.json",
    expectCode: 1,
    expectIncludes: ["不合格（fail）", "beta × rule-a", "beta で rule-a の違反を検出した"],
  },
];

let failed = 0;
for (const item of cases) {
  const outcome = await runVerify(item.file);
  const codeOk = outcome.code === item.expectCode;
  const textOk = item.expectIncludes.every((snippet) => outcome.output.includes(snippet));
  if (codeOk && textOk) {
    console.log(`OK: ${item.name}`);
    continue;
  }
  failed += 1;
  console.error(`NG: ${item.name}`);
  console.error(`  終了コード: 期待 ${item.expectCode} / 実際 ${outcome.code}`);
  for (const snippet of item.expectIncludes) {
    if (!outcome.output.includes(snippet)) console.error(`  出力に含まれていない: ${snippet}`);
  }
  console.error(outcome.output.trim());
}

const badCssMatrix = {
  targets: [{ id: "test/stylelint/bad.css", kind: "css", path: "test/stylelint/bad.css" }],
  checks: [
    { id: "no-transition-all", title: "transition all 禁止" },
    { id: "stylelint", title: "Stylelint" },
  ],
  combinations: [
    { target: "test/stylelint/bad.css", checkId: "no-transition-all" },
    { target: "test/stylelint/bad.css", checkId: "stylelint" },
  ],
};

const badResults = await runCodeReview(badCssMatrix);
const badReport = verifyReviewCoverage(badCssMatrix, badResults);
const detectedAll = badResults.some((row) => row.checkId === "no-transition-all" && row.status === "fail");
const detectedStylelint = badResults.some((row) => row.checkId === "stylelint" && row.status === "fail");
if (detectedAll && detectedStylelint && coverageFailed(badReport) && badReport.fail.length === 2) {
  console.log("OK: コード判定ランナーが test/stylelint/bad.css の違反を検出し、1対1照合も失敗する");
} else {
  failed += 1;
  console.error("NG: コード判定ランナーが違反見本を検出できなかった");
  console.error(JSON.stringify({ badResults, fail: badReport.fail }, null, 2));
}

if (failed > 0) {
  console.error(`\n${failed} 件の確認抜け検証テストが失敗しました`);
  process.exit(1);
}
console.log("\nOK: 確認抜け検証の正常系と異常系をすべて検出できました");
