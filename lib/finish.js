// Phone finish along the scroll story: [progress, back glass, glow]
export const FINISHES = [
  [0.0, "#1d211a", "#ADE052"],
  [0.3, "#5c1626", "#8E1F3A"],
  [0.5, "#1d211a", "#ADE052"],
  [0.72, "#1d211a", "#ADE052"],
  [0.9, "#1b2c4f", "#2F5BB0"],
];
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a, b, t) => { const A = hex(a), B = hex(b); return "#" + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, "0")).join(""); };
export function finishAt(p) {
  let i = 0; while (i < FINISHES.length - 1 && p > FINISHES[i + 1][0]) i++;
  const A = FINISHES[i], B = FINISHES[Math.min(i + 1, FINISHES.length - 1)];
  const t = B === A ? 0 : Math.max(0, Math.min(1, (p - A[0]) / (B[0] - A[0])));
  const s = t * t * (3 - 2 * t);
  return { body: mix(A[1], B[1], s), glow: mix(A[2], B[2], s) };
}
