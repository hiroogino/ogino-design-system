// Docs ページ（MDX）で使う表示部品。トークンは build/ts/tokens.ts から読む。
import type { CSSProperties, ReactNode } from "react";
import { coreValues, coreVars, themeValues, themeVars, typeNames, typeValues, typeVars } from "../../build/ts/tokens";
import { contrast, flatten, varName, type TokenRow } from "./flatten";

const portfolioValues = themeValues.portfolio;
const portfolioVars = themeVars.portfolio;

/** 表の見出しに使う、値の列のラベル */
function Table({ head, children }: { head: string[]; children: ReactNode }) {
  return (
    <div className="ds-table-wrap">
      <table className="ds-table">
        <thead>
          <tr>
            {head.map((h) => (
              <th key={h}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}

function Code({ children }: { children: ReactNode }) {
  return <code className="ds-code">{children}</code>;
}

// ---- 色 -------------------------------------------------------------------

/** semantic な色（brand 以外の色グループ）を、グループごとにスウォッチで並べる */
export function ColorSwatches({ group }: { group: "primitive" | "semantic" }) {
  const colorValues = portfolioValues.color;
  const colorVars = portfolioVars.color;
  const groups = Object.keys(colorValues).filter((g) => (g === "primitive") === (group === "primitive"));
  return (
    <div>
      {groups.map((g) => {
        const key = g as keyof typeof colorValues;
        const rows = flatten(colorValues[key] as never, colorVars[key] as never, [g]);
        return (
          <section key={g} className="ds-group">
            <h4 className="ds-group-title">color.{g}</h4>
            <div className="ds-swatches">
              {rows.map((row) => (
                <Swatch key={row.name} row={row} />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}

function Swatch({ row }: { row: TokenRow }) {
  const style = { "--swatch": row.cssVar } as CSSProperties;
  return (
    <div className="ds-swatch">
      <div className="ds-swatch-chip" style={style} />
      <div className="ds-swatch-name">{row.name.replace(/^color\./, "")}</div>
      <div className="ds-swatch-meta">
        <Code>{String(row.value)}</Code>
      </div>
      <div className="ds-swatch-meta">
        <Code>{varName(row.cssVar)}</Code>
      </div>
    </div>
  );
}

const color = portfolioValues.color;

/** 組み合わせごとのコントラスト比。トークンの値から計算する */
const contrastPairs: { label: string; fg: string; bg: string; need: number; note: string }[] = [
  { label: "text.primary / bg.default", fg: color.text.primary, bg: color.bg.default, need: 4.5, note: "本文" },
  { label: "text.secondary / bg.default", fg: color.text.secondary, bg: color.bg.default, need: 4.5, note: "本文" },
  { label: "text.muted / bg.default", fg: color.text.muted, bg: color.bg.default, need: 4.5, note: "補足の文字" },
  { label: "text.muted / bg.surface", fg: color.text.muted, bg: color.bg.surface, need: 4.5, note: "補足の文字" },
  { label: "text.inverse / bg.inverse", fg: color.text.inverse, bg: color.bg.inverse, need: 4.5, note: "Slate の上の文字" },
  { label: "text.inverse-muted / bg.inverse", fg: color.text["inverse-muted"], bg: color.bg.inverse, need: 4.5, note: "Slate の上の補足" },
  { label: "text.on-accent / bg.accent", fg: color.text["on-accent"], bg: color.bg.accent, need: 4.5, note: "Amber のボタンの文字" },
  { label: "border.focus / bg.default", fg: color.border.focus, bg: color.bg.default, need: 3, note: "フォーカスリング（通常の背景）" },
  { label: "border.focus-inverse / bg.inverse", fg: color.border["focus-inverse"], bg: color.bg.inverse, need: 3, note: "フォーカスリング（Slate の背景）" },
  { label: "accent.icon / bg.inverse", fg: color.accent.icon, bg: color.bg.inverse, need: 3, note: "意味のあるアイコン（Slate の上）" },
  { label: "accent.icon / bg.default", fg: color.accent.icon, bg: color.bg.default, need: 3, note: "白の上は装飾だけ（基準に届かない）" },
];

export function ContrastTable() {
  return (
    <Table head={["組み合わせ（前景 / 背景）", "コントラスト比", "必要な比", "結果", "用途"]}>
      {contrastPairs.map((p) => {
        const ratio = contrast(p.fg, p.bg);
        return (
          <tr key={p.label}>
            <td>
              <Code>{p.label}</Code>
            </td>
            <td>{ratio.toFixed(2)} : 1</td>
            <td>{p.need} : 1</td>
            <td>{ratio >= p.need ? "満たす" : "満たさない"}</td>
            <td>{p.note}</td>
          </tr>
        );
      })}
    </Table>
  );
}

/** アンバーの使い方の見本。実際のトークンで描く */
export function AmberRule() {
  return (
    <div className="ds-amber-demo">
      <div className="ds-amber-panel ds-amber-panel-light">
        <div className="ds-amber-title">白の上: 装飾だけ</div>
        <div className="ds-amber-line" />
        <p className="ds-amber-text">線や塗りは使ってよい。文字には使わない。</p>
        <p className="ds-amber-caption">Amber は白の上で 2.13:1。意味を持たせない。</p>
      </div>
      <div className="ds-amber-panel ds-amber-panel-inverse">
        <div className="ds-amber-title">Slate の上: 意味のあるものにも使える</div>
        <div className="ds-amber-line" />
        <p className="ds-amber-text">アイコンや線に使える。文字は白系のままにする。</p>
        <p className="ds-amber-caption">Amber は Slate の上で 4.65:1。</p>
      </div>
    </div>
  );
}

/** フォーカスリングの見本。太さ 2px、要素との隙間 2px */
export function FocusRingDemo() {
  return (
    <div className="ds-focus-demo">
      <div className="ds-focus-panel ds-focus-panel-light">
        <span className="ds-focus-target ds-focus-target-light">Slate のリング</span>
        <div className="ds-focus-caption">通常の背景: color.border.focus</div>
      </div>
      <div className="ds-focus-panel ds-focus-panel-inverse">
        <span className="ds-focus-target ds-focus-target-inverse">Amber のリング</span>
        <div className="ds-focus-caption">Slate の背景: color.border.focus-inverse</div>
      </div>
    </div>
  );
}

// ---- 文字 -------------------------------------------------------------------

function sampleText(fontFamily: string, fontSize: string): string {
  const large = parseInt(fontSize, 10) >= 80; // 大きい見出しは、横にはみ出さない短い文にする
  if (fontFamily.includes("Mono")) return "LABEL 01 / Case";
  if (fontFamily.includes("Geist")) return large ? "Aa" : "Let's talk.";
  return large ? "見出し" : "見出しと本文のサンプル";
}

/** 文字ロールを、実際のスタイルで表示する。表の値も同じトークンから出す */
export function TypographySpecimens() {
  const roles = Object.keys(portfolioValues.typography) as (keyof typeof portfolioValues.typography)[];
  return (
    <div className="ds-type-list">
      {roles.map((role) => {
        const spec: Record<string, string | number> = portfolioValues.typography[role];
        const specVars: Record<string, string> = portfolioVars.typography[role];
        const style: CSSProperties = {
          fontFamily: specVars.fontFamily,
          fontWeight: specVars.fontWeight,
          fontSize: specVars.fontSize,
          lineHeight: specVars.lineHeight,
          letterSpacing: specVars.letterSpacing,
        };
        return (
          <div key={role} className="ds-type-row">
            <div className="ds-type-meta">
              <div className="ds-type-name">{role}</div>
              <div className="ds-type-spec">
                {spec.fontFamily} / {spec.fontWeight} / {spec.fontSize}
                {spec.lineHeight !== undefined && <> / 行間 {spec.lineHeight}</>}
                {spec.letterSpacing !== undefined && <> / 字間 {spec.letterSpacing}</>}
              </div>
              <div className="ds-type-spec">
                <Code>--typography-{role}-*</Code>
              </div>
            </div>
            <div className="ds-type-sample">
              <span style={style}>{sampleText(String(spec.fontFamily), String(spec.fontSize))}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ---- core の表 ---------------------------------------------------------------

/** core の1グループ（space、font.size など）を表にする。見本の列を足せる */
export function CoreTable({
  group,
  preview,
}: {
  /** coreValues のキーを「.」でつないだもの（例: "space"、"font.size"、"motion.duration"） */
  group: string;
  preview?: "space" | "duration" | "radius";
}) {
  const path = group.split(".");
  const pick = (root: Record<string, unknown>) => path.reduce<unknown>((o, k) => (o as Record<string, unknown>)[k], root);
  const values = pick(coreValues) as Record<string, string | number>;
  const vars = pick(coreVars) as Record<string, string>;
  const rows = flatten(values, vars, path);
  return (
    <Table head={preview ? ["名前", "値", "CSS 変数", "見本"] : ["名前", "値", "CSS 変数"]}>
      {rows.map((row) => (
        <tr key={row.name}>
          <td>{row.name}</td>
          <td>{String(row.value)}</td>
          <td>
            <Code>{varName(row.cssVar)}</Code>
          </td>
          {preview && (
            <td>
              <Preview kind={preview} row={row} />
            </td>
          )}
        </tr>
      ))}
    </Table>
  );
}

function Preview({ kind, row }: { kind: "space" | "duration" | "radius"; row: TokenRow }) {
  if (kind === "space") {
    return <div className="ds-space-bar" style={{ "--size": row.cssVar } as CSSProperties} />;
  }
  if (kind === "radius") {
    return <div className="ds-radius-box" style={{ "--radius": row.cssVar } as CSSProperties} />;
  }
  return (
    <div className="ds-motion-track">
      <div
        className="ds-motion-dot"
        style={{ "--duration": row.cssVar, "--easing": coreVars.motion.easing.out } as CSSProperties}
      />
    </div>
  );
}

/** 3タイプのトークンを横並びの表にする。メディアだけが持つ本文トークンも含める */
export function TypeTable() {
  const rows = Array.from(
    new Map(
      typeNames.flatMap((name) => flatten(typeValues[name], typeVars[name]).map((row) => [row.name, row] as const)),
    ).values(),
  );
  return (
    <Table head={["名前", "CSS 変数", ...typeNames]}>
      {rows.map((row) => (
        <tr key={row.name}>
          <td>{row.name}</td>
          <td>
            <Code>{varName(row.cssVar)}</Code>
          </td>
          {typeNames.map((name) => {
            const match = flatten(typeValues[name], typeVars[name]).find((item) => item.name === row.name);
            return <td key={name}>{match ? String(match.value) : "—"}</td>;
          })}
        </tr>
      ))}
    </Table>
  );
}

/** theme の font.family を表にする */
export function FontFamilyTable() {
  const rows = flatten(portfolioValues.font, portfolioVars.font, ["font"]);
  return (
    <Table head={["名前", "値", "CSS 変数"]}>
      {rows.map((row) => (
        <tr key={row.name}>
          <td>{row.name}</td>
          <td>{String(row.value)}</td>
          <td>
            <Code>{varName(row.cssVar)}</Code>
          </td>
        </tr>
      ))}
    </Table>
  );
}
