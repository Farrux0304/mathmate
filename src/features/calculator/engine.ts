import { formatNumber } from '../../utils/format';
import { mathDeg, mathRad } from '../../utils/math';

export type AngleMode = 'deg' | 'rad';

/** Ochilgan, lekin yopilmagan qavslarni avtomatik yopadi: "sqrt(9" → "sqrt(9)". */
export function autoClose(expr: string): string {
  let open = 0;
  for (const ch of expr) {
    if (ch === '(') open++;
    else if (ch === ')') open = Math.max(0, open - 1);
  }
  return expr + ')'.repeat(open);
}

/** Ifodani LaTeX ko'rinishiga o'tkazadi. Tahlil qilib bo'lmasa — null. */
export function exprToTex(expr: string): string | null {
  if (!expr.trim()) return null;
  try {
    const node = mathRad.parse(autoClose(expr));
    return node.toTex({ parenthesis: 'keep', implicit: 'hide' });
  } catch {
    return null;
  }
}

export interface CalcResult {
  /** Ekranda ko'rsatiladigan matn */
  text: string;
  /** Natijaning LaTeX ko'rinishi */
  tex: string;
  /** Keyingi hisoblarda "Ans" sifatida ishlatiladigan son (agar haqiqiy son bo'lsa) */
  numeric: number | null;
}

function fractionTex(x: number): string | null {
  if (!Number.isFinite(x) || Number.isInteger(x)) return null;
  try {
    const f = mathRad.fraction(x);
    const n = Number(f.n) * Number(f.s);
    const d = Number(f.d);
    if (d > 100000 || Math.abs(n / d - x) > 1e-10) return null;
    const sign = n < 0 ? '-' : '';
    return `${sign}\\frac{${Math.abs(n)}}{${d}}`;
  } catch {
    return null;
  }
}

/**
 * Ifodani hisoblaydi.
 * @param asFraction natijani oddiy kasr ko'rinishida ko'rsatishga harakat qiladi
 */
export function evaluate(
  expr: string,
  mode: AngleMode,
  ans: number,
  asFraction = false,
): CalcResult {
  const source = autoClose(expr).trim();
  if (!source) throw new Error('Ifoda bo‘sh');

  const math = mode === 'deg' ? mathDeg : mathRad;
  let value: unknown;
  try {
    value = math.evaluate(source, { Ans: ans });
  } catch (e) {
    const msg = e instanceof Error ? e.message : '';
    if (/aniqlanmagan/.test(msg)) throw e;
    throw new Error('Ifodada xato bor');
  }

  if (typeof value === 'number') {
    if (Number.isNaN(value)) throw new Error('Natija aniqlanmagan');
    if (!Number.isFinite(value)) throw new Error('Natija cheksiz (nolga bo‘lish?)');
    const text = formatNumber(value, 12);
    const frac = asFraction ? fractionTex(value) : null;
    const [mant, exp] = text.split('e');
    const tex = frac ?? (exp !== undefined ? `${mant}\\times10^{${Number(exp)}}` : text);
    return { text, tex, numeric: value };
  }

  if (math.isComplex(value)) {
    const text = math.format(value, { precision: 10 });
    return { text, tex: text.replace(/\*/g, ''), numeric: null };
  }

  if (typeof value === 'boolean') {
    return { text: value ? 'rost' : 'yolg‘on', tex: `\\text{${value ? 'rost' : 'yolg‘on'}}`, numeric: null };
  }

  if (value === undefined || typeof value === 'function') {
    throw new Error('Ifoda to‘liq emas');
  }

  const text = math.format(value, { precision: 10 });
  return { text, tex: `\\text{${text}}`, numeric: null };
}

/** Saqlangan ifodani tugma "tokenlari"ga ajratadi (⌫ bitta funksiyani butunlay o'chirishi uchun). */
export function tokenize(expr: string): string[] {
  return expr.match(/(?:sqrt|nthRoot|log10|log|sin|cos|tan)\(|pi|Ans|./g) ?? [];
}
