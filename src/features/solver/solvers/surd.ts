import { Fraction, lcm } from '../../../utils/fraction';
import { squareSplit } from './common';

const MINUS = '−';

/** Butun sonni oddiy matnda yozish (manfiy belgisi — haqiqiy minus "−") */
function intPlain(n: number): string {
  return n < 0 ? `${MINUS}${-n}` : String(n);
}

/**
 * Aniq son: r + s·√m (r, s — kasrlar, m — kvadratdan xoli natural son).
 * Kvadrat tenglama ildizlari doim shunday ko'rinishda bo'ladi: (−b ± √D) / (2a).
 */
export class Surd {
  readonly r: Fraction;
  readonly s: Fraction;
  readonly m: number;

  private constructor(r: Fraction, s: Fraction, m: number) {
    this.r = r;
    this.s = m === 1 ? Fraction.ZERO : s;
    this.m = m;
    if (m === 1 && !s.isZero()) this.r = r.add(s);
  }

  static rational(f: Fraction): Surd {
    return new Surd(f, Fraction.ZERO, 1);
  }

  /** r + s·√n — n dan to'liq kvadrat avtomatik chiqariladi (√8 = 2√2) */
  static of(r: Fraction, s: Fraction, n: number): Surd {
    if (n < 0 || !Number.isSafeInteger(n)) throw new Error('Noto‘g‘ri ildiz ostidagi son');
    if (n === 0 || s.isZero()) return Surd.rational(r);
    const { s: out, m } = squareSplit(n);
    return new Surd(r, s.mul(out), m);
  }

  isRational(): boolean {
    return this.m === 1 || this.s.isZero();
  }

  toNumber(): number {
    return this.r.toNumber() + this.s.toNumber() * Math.sqrt(this.m);
  }

  /** Umumiy maxrajga keltirish: (p + q√m) / d, d > 0 */
  private parts(): { p: number; q: number; d: number } {
    const d = lcm(this.r.d, this.s.d);
    return { p: this.r.n * (d / this.r.d), q: this.s.n * (d / this.s.d), d };
  }

  /** Oddiy matn: 3, −3/2, 1−√2, (3+√5)/2, −√3/2 */
  toPlain(): string {
    if (this.isRational()) {
      const f = this.r;
      return f.d === 1 ? intPlain(f.n) : `${intPlain(f.n)}/${f.d}`;
    }
    const { p, q, d } = this.parts();
    const rad = `${Math.abs(q) === 1 ? '' : Math.abs(q)}√${this.m}`;
    if (p === 0) return `${q < 0 ? MINUS : ''}${rad}${d === 1 ? '' : `/${d}`}`;
    const core = `${intPlain(p)}${q < 0 ? MINUS : '+'}${rad}`;
    return d === 1 ? core : `(${core})/${d}`;
  }

  /** LaTeX: 3, -\frac{3}{2}, 1 - \sqrt{2}, \frac{3 + \sqrt{5}}{2} */
  toLatex(): string {
    if (this.isRational()) return this.r.toLatex();
    const { p, q, d } = this.parts();
    const rad = `${Math.abs(q) === 1 ? '' : Math.abs(q)}\\sqrt{${this.m}}`;
    if (p === 0) {
      const sign = q < 0 ? '-' : '';
      return d === 1 ? `${sign}${rad}` : `${sign}\\frac{${rad}}{${d}}`;
    }
    const core = `${p} ${q < 0 ? '-' : '+'} ${rad}`;
    return d === 1 ? core : `\\frac{${core}}{${d}}`;
  }
}
