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

/** Foydalanuvchiga o'zgarishsiz ko'rsatiladigan hisoblash xatosi */
export class CalcError extends Error {}

/** @param unit bitta birlikning radiandagi qiymati: radian rejimida 1, gradusda π/180 */
function trig(unit: number) {
  const clean = (v: number) => snapInt(snapZero(v));
  /** arcsin/arccos argumenti: [−1; 1] dan tashqarida haqiqiy qiymat yo'q (1.0000000000000002 kabi xato — 1 deb olinadi) */
  const ratio = (x: number) => {
    const r = snapInt(x);
    if (!(Math.abs(r) <= 1)) throw new CalcError('Natija aniqlanmagan');
    return r;
  };
  return {
    sin: (x: number) => clean(Math.sin(x * unit)),
    cos: (x: number) => clean(Math.cos(x * unit)),
    tan: (x: number) => {
      const c = Math.cos(x * unit);
      if (Math.abs(c) < EPS) throw new CalcError('tg bu burchakda aniqlanmagan');
      return clean(Math.sin(x * unit) / c);
    },
    cot: (x: number) => {
      const s = Math.sin(x * unit);
      if (Math.abs(s) < EPS) throw new CalcError('ctg bu burchakda aniqlanmagan');
      return clean(Math.cos(x * unit) / s);
    },
    asin: (x: number) => clean(Math.asin(ratio(x)) / unit),
    acos: (x: number) => clean(Math.acos(ratio(x)) / unit),
    atan: (x: number) => clean(Math.atan(x) / unit),
  };
}

/** n! — faqat 0 dan 170 gacha butun sonlar (171! number turiga sig'maydi) */
function factorial(x: number): number {
  const n = snapInt(x);
  if (!Number.isInteger(n) || n < 0) throw new CalcError('n! faqat 0 va musbat butun sonlar uchun aniqlangan');
  if (n > 170) throw new CalcError('n! juda katta: n ko‘pi bilan 170 bo‘lsin');
  let r = 1;
  for (let i = 2; i <= n; i++) r *= i;
  return r;
}

/** Radian rejimi */
export const mathRad: MathJsInstance = create(all, { number: 'number' });
mathRad.import({ ...trig(1), factorial }, { override: true });

/** Gradus rejimi — sin, cos, tg, ctg argumenti va arcsin, arccos, arctg natijasi gradusda */
export const mathDeg: MathJsInstance = create(all, { number: 'number' });
mathDeg.import({ ...trig(Math.PI / 180), factorial }, { override: true });

/** Grafik uchun: radian, lekin x! math.js'nikidek uzluksiz (faqat butun nuqtalarda bo'lsa, chiziq chizilmaydi) */
export const mathGraph: MathJsInstance = create(all, { number: 'number' });
mathGraph.import(trig(1), { override: true });
