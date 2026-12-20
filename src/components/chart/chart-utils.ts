export function cx(...parts: Array<string | undefined | false>): string {
  return parts.filter(Boolean).join(" ");
}

export function polarPoint(
  cx: number,
  cy: number,
  radius: number,
  index: number,
  total: number,
  startAngle = -Math.PI / 2,
): { x: number; y: number } {
  const angle = startAngle + (Math.PI * 2 * index) / total;
  return {
    x: cx + radius * Math.cos(angle),
    y: cy + radius * Math.sin(angle),
  };
}

export function polygonPoints(
  cx: number,
  cy: number,
  radius: number,
  total: number,
): string {
  return Array.from({ length: total }, (_, index) => {
    const point = polarPoint(cx, cy, radius, index, total);
    return `${point.x},${point.y}`;
  }).join(" ");
}
