/**
 * Grafik oynasi (viewport) matematikasi: koordinata o'zgarishlari, zoom, panjara qadami.
 * Sof funksiyalar — React yoki canvas'ga bog'liq emas.
 */

export interface View {
  /** Ekran markazidagi nuqtaning matematik koordinatalari */
  cx: number;
  cy: number;
  /** Bir birlik necha CSS pikselga teng */
  scale: number;
}

export const DEFAULT_VIEW: View = { cx: 0, cy: 0, scale: 40 };
export const MIN_SCALE = 0.01;
export const MAX_SCALE = 1e6;

export interface Size {
  w: number;
  h: number;
}

export const toScreenX = (v: View, s: Size, x: number) => s.w / 2 + (x - v.cx) * v.scale;
export const toScreenY = (v: View, s: Size, y: number) => s.h / 2 - (y - v.cy) * v.scale;
export const toMathX = (v: View, s: Size, px: number) => v.cx + (px - s.w / 2) / v.scale;
export const toMathY = (v: View, s: Size, py: number) => v.cy - (py - s.h / 2) / v.scale;

const clampScale = (k: number) => Math.min(MAX_SCALE, Math.max(MIN_SCALE, k));

/**
 * Zoom: `from` nuqta ostidagi matematik nuqta zoomdan keyin `to` nuqtaga tushadi.
 * Sichqoncha g'ildiragida from = to (kursor atrofida zoom),
 * ikki barmoqli pinch'da to — barmoqlar o'rtasining yangi joyi (bir vaqtda siljitish ham).
 */
export function zoomAt(v: View, s: Size, from: { x: number; y: number }, to: { x: number; y: number }, factor: number): View {
  const mx = toMathX(v, s, from.x);
  const my = toMathY(v, s, from.y);
  const scale = clampScale(v.scale * factor);
  return {
    scale,
    cx: mx - (to.x - s.w / 2) / scale,
    cy: my + (to.y - s.h / 2) / scale,
  };
}

/** Ekrandagi siljitish (piksellarda) */
export function pan(v: View, dx: number, dy: number): View {
  return { ...v, cx: v.cx - dx / v.scale, cy: v.cy + dy / v.scale };
}

/** Panjara uchun "chiroyli" qadam: 1, 2, 5 × 10ⁿ, kamida minPx piksel */
export function niceStep(scale: number, minPx = 60): number {
  const raw = minPx / scale;
  const p = 10 ** Math.floor(Math.log10(raw));
  const n = raw / p;
  return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10) * p;
}

/** O'q yozuvlari uchun sonni chiroyli formatlash */
export function formatTick(value: number, step: number): string {
  if (Math.abs(value) < step / 1e6) return '0';
  const abs = Math.abs(value);
  if (abs >= 1e6 || abs < 1e-4) return value.toExponential(0).replace('+', '');
  const decimals = Math.max(0, -Math.floor(Math.log10(step)));
  return value.toFixed(decimals).replace('-', '−');
}
