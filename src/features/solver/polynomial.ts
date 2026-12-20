import { Fraction } from '../../utils/fraction';
import { SolveError } from './types';

/**
 * Bir o'zgaruvchili ko'phad: coeffs[k] — x^k oldidagi koeffitsiyent.
 */
export class Poly {
  readonly coeffs: Fraction[];

  constructor(coeffs: Fraction[]) {
    const c = [...coeffs];
    while (c.length > 1 && c[c.length - 1].isZero()) c.pop();
    this.coeffs = c.length ? c : [Fraction.ZERO];
  }

  static constant(f: Fraction): Poly {
    return new Poly([f]);
  }
  static variable(): Poly {
    return new Poly([Fraction.ZERO, Fraction.ONE]);
  }

  get degree(): number {
    return this.coeffs.length === 1 && this.coeffs[0].isZero() ? -Infinity : this.coeffs.length - 1;
  }

  coef(k: number): Fraction {
    return this.coeffs[k] ?? Fraction.ZERO;
  }

  isConstant(): boolean {
    return this.coeffs.length === 1;
  }

  add(o: Poly): Poly {
    const n = Math.max(this.coeffs.length, o.coeffs.length);
    return new Poly(Array.from({ length: n }, (_, i) => this.coef(i).add(o.coef(i))));
  }
  sub(o: Poly): Poly {
    return this.add(o.neg());
  }
  neg(): Poly {
    return new Poly(this.coeffs.map((c) => c.neg()));
  }
  scale(f: Fraction): Poly {
    return new Poly(this.coeffs.map((c) => c.mul(f)));
  }
  mul(o: Poly): Poly {
    const res = Array.from({ length: this.coeffs.length + o.coeffs.length - 1 }, () => Fraction.ZERO);
    this.coeffs.forEach((a, i) =>
      o.coeffs.forEach((b, j) => {
        res[i + j] = res[i + j].add(a.mul(b));
      }),
    );
    const p = new Poly(res);
    if (p.coeffs.length > 7) throw new SolveError('Ifoda darajasi juda katta');
    return p;
  }
  div(o: Poly): Poly {
    if (!o.isConstant()) {
      throw new SolveError('O‘zgaruvchiga bo‘lish hozircha qo‘llab-quvvatlanmaydi');
    }
    if (o.coeffs[0].isZero()) throw new SolveError('Nolga bo‘lish mumkin emas');
    return this.scale(Fraction.ONE.div(o.coeffs[0]));
  }
  pow(k: number): Poly {
    let r = Poly.constant(Fraction.ONE);
    for (let i = 0; i < k; i++) r = r.mul(this);
    return r;
  }

  evaluate(x: Fraction): Fraction {
    return this.coeffs.reduceRight((acc, c) => acc.mul(x).add(c), Fraction.ZERO);
  }

  /** LaTeX: 2x^{2} - 3x + \frac{1}{2} */
  toLatex(v = 'x'): string {
    const parts: string[] = [];
    for (let k = this.coeffs.length - 1; k >= 0; k--) {
      const c = this.coeffs[k];
      if (c.isZero()) continue;
      const neg = c.isNegative();
      const abs = c.abs();
      let body: string;
      const varPart = k === 0 ? '' : k === 1 ? v : `${v}^{${k}}`;
      if (k === 0) body = abs.toLatex();
      else body = (abs.isOne() ? '' : abs.toLatex()) + varPart;
      if (parts.length === 0) parts.push((neg ? '-' : '') + body);
      else parts.push(`${neg ? '-' : '+'} ${body}`);
    }
    return parts.length ? parts.join(' ') : '0';
  }
}
