import { Fraction } from '../../../utils/fraction';

/** Yig'indidagi bitta had: coef · v^power */
export interface Term {
  coef: Fraction;
  power: number;
}

/** Hadlar ro'yxatini LaTeX yig'indiga aylantiradi: [3x, -5] → "3x - 5". Bo'sh bo'lsa "0". */
export function termsLatex(terms: Term[], v: string): string {
  const out: string[] = [];
  for (const { coef, power } of terms) {
    if (coef.isZero()) continue;
    const neg = coef.isNegative();
    const abs = coef.abs();
    const varPart = power === 0 ? '' : power === 1 ? v : `${v}^{${power}}`;
    const body = power === 0 ? abs.toLatex() : (abs.isOne() ? '' : abs.toLatex()) + varPart;
    if (out.length === 0) out.push((neg ? '-' : '') + body);
    else out.push(`${neg ? '-' : '+'} ${body}`);
  }
  return out.length ? out.join(' ') : '0';
}

/** Butun sonning butun kvadrat ildizi (pastga yaxlitlangan) */
export function isqrt(n: number): number {
  if (n < 0) throw new Error('Manfiy son');
  let r = Math.floor(Math.sqrt(n));
  while (r * r > n) r--;
  while ((r + 1) * (r + 1) <= n) r++;
  return r;
}

/** Tub ko'paytuvchilarga ajratish: 72 → [[2,3],[3,2]] */
export function factorize(n: number): Array<[number, number]> {
  const res: Array<[number, number]> = [];
  let x = n;
  for (let p = 2; p * p <= x; p++) {
    let e = 0;
    while (x % p === 0) {
      x /= p;
      e++;
    }
    if (e) res.push([p, e]);
  }
  if (x > 1) res.push([x, 1]);
  return res;
}

/** n = s² · m, bunda m kvadratdan xoli (eng katta to'liq kvadrat ajratiladi) */
export function squareSplit(n: number): { s: number; m: number } {
  let s = 1;
  let m = 1;
  for (const [p, e] of factorize(n)) {
    s *= p ** Math.floor(e / 2);
    if (e % 2) m *= p;
  }
  return { s, m };
}

/** Tub ko'paytuvchilar LaTeX'da: 2^{3} \cdot 3^{2} */
export function factorsLatex(f: Array<[number, number]>): string {
  return f.map(([p, e]) => (e === 1 ? `${p}` : `${p}^{${e}}`)).join(' \\cdot ');
}

/** k√m ko'rinishi (k=1 bo'lsa faqat √m, m=1 bo'lsa faqat k) */
export function radicalLatex(k: number, m: number): string {
  if (m === 1) return String(k);
  return `${k === 1 ? '' : k}\\sqrt{${m}}`;
}
