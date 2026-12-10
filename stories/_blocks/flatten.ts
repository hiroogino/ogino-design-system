// build/ts/tokens.ts（自動生成）の入れ子のオブジェクトを、表にしやすい1行ずつの形に直す。
// 値（*Values）と CSS 変数（*Vars）は同じ形なので、同じ道筋でたどって対にする。
// ここでトークンを手で書き写さない。トークンを変えて `npm run build:tokens` すれば、表も変わる。

export type TokenRow = {
  /** ドット区切りの名前（例: color.bg.default） */
  name: string;
  /** 生の値（例: "#FFFFFF"、"16px"、1.4） */
  value: string | number;
  /** CSS 変数の参照（例: "var(--color-bg-default)"） */
  cssVar: string;
};

type Tree = { readonly [key: string]: string | number | Tree };

export function flatten(values: Tree, vars: Tree, prefix: string[] = []): TokenRow[] {
  return Object.keys(values).flatMap((key) => {
    const value = values[key];
    const cssVar = vars[key];
    const path = [...prefix, key];
    if (typeof value === "object" && typeof cssVar === "object") {
      return flatten(value, cssVar, path);
    }
    return [{ name: path.join("."), value: value as string | number, cssVar: String(cssVar) }];
  });
}

/** "var(--space-16)" → "--space-16" */
export function varName(cssVar: string): string {
  return cssVar.replace(/^var\((.*)\)$/, "$1");
}

/** 色の相対輝度（WCAG 2.x）。hex は "#RRGGBB" */
function luminance(hex: string): number {
  const channels = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const [r, g, b] = channels.map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** コントラスト比（WCAG 2.x）。小数第2位まで */
export function contrast(foreground: string, background: string): number {
  const [light, dark] = [luminance(foreground), luminance(background)].sort((a, b) => b - a);
  return Math.round(((light + 0.05) / (dark + 0.05)) * 100) / 100;
}
