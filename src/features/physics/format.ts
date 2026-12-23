import { Fraction, lcm } from '../../utils/fraction';
import { approx } from '../../utils/format';
import { Exact } from '../geometry/exact';

/** Maxraji faqat 2 va 5 dan iborat kasr — chekli o'nli kasr */
export function isTerminating(f: Fraction): boolean {
  let d = f.d;
  while (d % 2 === 0) d /= 2;
  while (d % 5 === 0) d /= 5;
  return d === 1;
}

/** Chekli o'nli kasrni aniq yozish: 49/5 → "9.8" (yaxlitlashsiz) */
function decimalString(f: Fraction): string {
  if (f.d === 1) return String(f.n);
  const d = BigInt(f.d);
  // Eng kichik k: 10^k maxrajga bo'linadi (d = 2^a · 5^b bo'lgani uchun k = max(a, b))
  let k = 0;
  let p = 1n;
  while (p % d !== 0n) {
    k++;
    p *= 10n;
  }
  const scaled = (BigInt(Math.abs(f.n)) * p) / d;
  const s = scaled.toString().padStart(k + 1, '0');
  const int = s.slice(0, s.length - k);
  const frac = s.slice(s.length - k).replace(/0+$/, '');
  return (f.n < 0 ? '-' : '') + int + (frac ? '.' + frac : '');
}

/** Kasr LaTeX'da: chekli o'nli bo'lsa 9{,}8; aks holda \frac{5}{18} */
export function texNum(f: Fraction): string {
  if (f.isInteger()) return String(f.n);
  if (isTerminating(f)) return decimalString(f).replace('.', '{,}');
  return f.toLatex();
}

/** Ko'paytma/yig'indi ichida: manfiy bo'lsa qavs bilan */
export function texVal(f: Fraction): string {
  return f.isNegative() ? `\\left(${texNum(f)}\\right)` : texNum(f);
}

/** Oddiy matn: 9,8 yoki 5/18 */
export function plainNum(f: Fraction): string {
  if (f.isInteger()) return String(f.n);
  if (isTerminating(f)) return decimalString(f).replace('.', ',');
  return `${f.n}/${f.d}`;
}

/** Aniq son LaTeX'da: ratsional bo'lsa — o'nli yoki kasr; yig'indi bo'lsa — bitta kasr: (−1 + √41)/2 */
export function exactTex(e: Exact): string {
  if (e.isRational()) return texNum(e.rational());
  if (e.terms.length > 1) {
    const den = e.terms.reduce((d, t) => lcm(d, t.coef.d), 1);
    try {
      if (den > 1) return `\\frac{${e.scale(den).toLatex()}}{${den}}`;
    } catch {
      // Umumiy maxraj juda katta son bo'lib ketdi — hadlar alohida yoziladi
    }
  }
  return e.toLatex();
}

/** Taxminiy qiymat — faqat javob aniq o'nli son bo'lmasa */
export function exactApprox(e: Exact): string | undefined {
  if (e.isRational() && isTerminating(e.rational())) return undefined;
  return approx(e.toNumber(), 4);
}
