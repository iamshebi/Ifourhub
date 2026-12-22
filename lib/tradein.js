// Approximate trade-in values in INR for a 128 GB phone in good condition with 85-89% battery health.
// Based on public Indian resale and buyback listings (Dec 2026). The shop should review these regularly.
export const models = [
  ["iPhone 17 Pro Max", 98000], ["iPhone 17 Pro", 85000], ["iPhone Air", 62000], ["iPhone 17", 58000],
  ["iPhone 16 Pro Max", 72000], ["iPhone 16 Pro", 62000], ["iPhone 16 Plus", 50000], ["iPhone 16", 45000], ["iPhone 16e", 32000],
  ["iPhone 15 Pro Max", 58000], ["iPhone 15 Pro", 50000], ["iPhone 15 Plus", 38000], ["iPhone 15", 35000],
  ["iPhone 14 Pro Max", 43000], ["iPhone 14 Pro", 38000], ["iPhone 14 Plus", 28000], ["iPhone 14", 25000],
  ["iPhone 13 Pro Max", 34000], ["iPhone 13 Pro", 30000], ["iPhone 13", 21000], ["iPhone 13 mini", 18000],
  ["iPhone 12 Pro Max", 23000], ["iPhone 12 Pro", 20000], ["iPhone 12", 15000],
  ["iPhone 11 Pro Max", 16000], ["iPhone 11 Pro", 14000], ["iPhone 11", 11000],
];
export const storage = [["64 GB", 0.9], ["128 GB", 1], ["256 GB", 1.1], ["512 GB", 1.2], ["1 TB", 1.3]];
export const battery = [["90-100%", 1.05], ["85-89%", 1], ["80-84%", 0.92], ["Below 80%", 0.82], ["Not sure", 0.9]];
export const display = [["Original, working", 1], ["Replaced", 0.85], ["Cracked or touch issue", 0.7]];
export const brands = ["Apple", "Samsung", "OnePlus", "Xiaomi or Redmi", "Vivo", "OPPO", "Realme", "Motorola", "Other"];
export const condition = [
  ["Like new", 1.05, "No marks at all"],
  ["Good", 1, "Light signs of use"],
  ["Fair", 0.88, "Visible scratches or dents"],
  ["Damaged", 0.65, "Cracked glass or a fault"],
];
const r500 = (n) => Math.round(n / 500) * 500;
export function estimate({ model, store, batt, cond, box, disp, func }) {
  const m = models.find((x) => x[0] === model); if (!m) return null;
  const s = storage.find((x) => x[0] === store)?.[1] ?? 1;
  const b = battery.find((x) => x[0] === batt)?.[1] ?? 1;
  const c = condition.find((x) => x[0] === cond)?.[1] ?? 1;
  const dsp = display.find((x) => x[0] === disp)?.[1] ?? 1;
  const mid = m[1] * s * b * c * dsp * (func === false ? 0.8 : 1) * (box ? 1.03 : 1);
  return [r500(mid * 0.92), r500(mid * 1.05)];
}
export const inr = (n) => "\u20b9" + n.toLocaleString("en-IN");
