/**
 * Aniq kasr arifmetikasi (rational numbers).
 * Yechim qadamlarini o'nli xatolarsiz ko'rsatish uchun ishlatiladi.
 */

export function gcd(a: number, b: number): number {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) {
    [a, b] = [b, a % b];
  }
  return a;
}

export function lcm(a: number, b: number): number {
  if (a === 0 || b === 0) return 0;
  return Math.abs((a / gcd(a, b)) * b);
}

export class Fraction {
  readonly n: number;
  readonly d: number;

  constructor(n: number, d = 1) {
    if (d === 0) throw new Error('Nolga bo‘lish mumkin emas');
    if (!Number.isInteger(n) || !Number.isInteger(d)) {
      throw new Error('Kasr surat va maxraji butun son bo‘lishi kerak');
    }
    if (d < 0) {
      n = -n;
      d = -d;
    }
    const g = gcd(n, d) || 1;
    this.n = n / g;
    this.d = d / g;
    if (!Number.isSafeInteger(this.n) || !Number.isSafeInteger(this.d)) {
      throw new Error('Sonlar juda katta');
    }
  }

  static readonly ZERO = new Fraction(0);
  static readonly ONE = new Fraction(1);

  /** "2.5", "3", "0,75" kabi o'nli yozuvdan aniq kasr hosil qiladi. */
  static fromDecimalString(raw: string): Fraction {
    const s = raw.replace(',', '.');
    if (!/^\d*\.?\d*$/.test(s) || s === '' || s === '.') {
      throw new Error(`Noto‘g‘ri son: ${raw}`);
    }
    const [intPart, fracPart = ''] = s.split('.');
    const denom = 10 ** fracPart.length;
    const num = Number((intPart || '0') + fracPart);
    return new Fraction(num, denom);
  }

  static from(x: number | Fraction): Fraction {
    return x instanceof Fraction ? x : new Fraction(x);
  }

  add(o: Fraction | number): Fraction {
    const b = Fraction.from(o);
    return new Fraction(this.n * b.d + b.n * this.d, this.d * b.d);
  }
  sub(o: Fraction | number): Fraction {
    const b = Fraction.from(o);
    return new Fraction(this.n * b.d - b.n * this.d, this.d * b.d);
  }
  mul(o: Fraction | number): Fraction {
    const b = Fraction.from(o);
    return new Fraction(this.n * b.n, this.d * b.d);
  }
  div(o: Fraction | number): Fraction {
    const b = Fraction.from(o);
    if (b.n === 0) throw new Error('Nolga bo‘lish mumkin emas');
    return new Fraction(this.n * b.d, this.d * b.n);
  }
  neg(): Fraction {
    return new Fraction(-this.n, this.d);
  }
  abs(): Fraction {
    return new Fraction(Math.abs(this.n), this.d);
  }
  pow(k: number): Fraction {
    let r = Fraction.ONE;
    for (let i = 0; i < k; i++) r = r.mul(this);
    return r;
  }

  isZero(): boolean {
    return this.n === 0;
  }
  isOne(): boolean {
    return this.n === 1 && this.d === 1;
  }
  isInteger(): boolean {
    return this.d === 1;
  }
  isNegative(): boolean {
    return this.n < 0;
  }
  equals(o: Fraction | number): boolean {
    const b = Fraction.from(o);
    return this.n === b.n && this.d === b.d;
  }
  toNumber(): number {
    return this.n / this.d;
  }

  /** KaTeX uchun: 5, -3, \frac{1}{2}, -\frac{3}{4} */
  toLatex(): string {
    if (this.d === 1) return String(this.n);
    const sign = this.n < 0 ? '-' : '';
    return `${sign}\\frac{${Math.abs(this.n)}}{${this.d}}`;
  }

  /** Ko'paytma ichida qavsga olish kerak bo'lsa (manfiy son) qavs bilan. */
  toLatexParen(): string {
    return this.n < 0 ? `\\left(${this.toLatex()}\\right)` : this.toLatex();
  }

  toString(): string {
    return this.d === 1 ? String(this.n) : `${this.n}/${this.d}`;
  }
}
