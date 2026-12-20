/** Sonni o'qish uchun qulay ko'rinishda formatlaydi (ortiqcha nollarsiz). */
export function formatNumber(x: number, precision = 10): string {
  if (!Number.isFinite(x)) return x > 0 ? '∞' : x < 0 ? '−∞' : 'aniqlanmagan';
  if (Object.is(x, -0) || Math.abs(x) < 1e-14) return '0';
  const abs = Math.abs(x);
  if (abs >= 1e12 || abs < 1e-6) {
    return x.toExponential(6).replace(/\.?0+e/, 'e');
  }
  return String(Number(x.toPrecision(precision)));
}

/** Taxminiy qiymat: 1.414… ko'rinishida (4 xona). */
export function approx(x: number, digits = 4): string {
  const r = Number(x.toFixed(digits));
  return String(Object.is(r, -0) ? 0 : r);
}
