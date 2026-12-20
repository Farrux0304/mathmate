import { all, create, type MathJsInstance } from 'mathjs';

/**
 * Ilova bo'ylab ishlatiladigan math.js nusxalari.
 * Trigonometrik funksiyalar "tozalangan": sin(π), cos(π/2) kabi qiymatlar
 * 1.2e-16 o'rniga aniq 0 qaytaradi (suzuvchi nuqta xatosi yo'qotiladi).
 */

const EPS = 1e-12;

/** Nolga juda yaqin qiymatni 0 ga aylantiradi. */
export const snapZero = (v: number) => (Math.abs(v) < EPS ? 0 : v);

/** Butun songa juda yaqin qiymatni o'sha butun songa yaxlitlaydi (tan(π/4) = 0.9999999999999999 → 1). */
const snapInt = (v: number) => {
  const r = Math.round(v);
  return Math.abs(v - r) < EPS ? r : v;
};

function trig(toRad: (x: number) => number) {
  return {
    sin: (x: number) => snapInt(snapZero(Math.sin(toRad(x)))),
    cos: (x: number) => snapInt(snapZero(Math.cos(toRad(x)))),
    tan: (x: number) => {
      const r = toRad(x);
      const c = Math.cos(r);
      if (Math.abs(c) < EPS) throw new Error('tan bu burchakda aniqlanmagan');
      return snapInt(snapZero(Math.sin(r) / c));
    },
  };
}

/** Radian rejimi */
export const mathRad: MathJsInstance = create(all, { number: 'number' });
mathRad.import(trig((x) => x), { override: true });

/** Gradus rejimi — sin/cos/tan argumenti gradusda */
export const mathDeg: MathJsInstance = create(all, { number: 'number' });
mathDeg.import(
  trig((x) => (x * Math.PI) / 180),
  { override: true },
);
