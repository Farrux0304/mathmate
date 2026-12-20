import { Fraction } from '../../utils/fraction';
import { squareSplit } from '../solver/solvers/common';

/** Bitta had: coef · √root · π^pi (root — kvadratdan xoli butun son) */
interface Term {
  coef: Fraction;
  root: number;
  pi: number;
}

/**
 * Aniq son: kasr, ildiz va π qatnashgan hadlar yig'indisi.
 * Masalan: 25π, 5√2, 7 + 5√2, \frac{3\sqrt{3}}{4}.
 */
export class Exact {
  readonly terms: Term[];

  private constructor(terms: Term[]) {
    const map = new Map<string, Term>();
    for (const t of terms) {
      const key = `${t.root}|${t.pi}`;
      const prev = map.get(key);
      map.set(key, prev ? { ...prev, coef: prev.coef.add(t.coef) } : t);
    }
    this.terms = [...map.values()]
      .filter((t) => !t.coef.isZero())
      .sort((x, y) => x.pi - y.pi || x.root - y.root);
  }

  /** c · √root · π^pi — ildiz avtomatik soddalashtiriladi */
  static of(c: Fraction | number, root = 1, pi = 0): Exact {
    const f = Fraction.from(c);
    if (root === 1) return new Exact([{ coef: f, root: 1, pi }]);
    const { s, m } = squareSplit(root);
    return new Exact([{ coef: f.mul(s), root: m, pi }]);
  }

  /** Musbat kasrning kvadrat ildizi: √(n/d) = √(n·d) / d */
  static sqrt(f: Fraction): Exact {
    if (f.isNegative()) throw new Error('Manfiy sondan ildiz');
    const nd = f.n * f.d;
    if (!Number.isSafeInteger(nd)) throw new Error('Sonlar juda katta');
    return Exact.of(new Fraction(1, f.d), nd);
  }

  add(o: Exact): Exact {
    return new Exact([...this.terms, ...o.terms]);
  }

  scale(k: Fraction | number): Exact {
    const f = Fraction.from(k);
    return new Exact(this.terms.map((t) => ({ ...t, coef: t.coef.mul(f) })));
  }

  mul(o: Exact): Exact {
    const out: Term[] = [];
    for (const a of this.terms) {
      for (const b of o.terms) {
        const { s, m } = squareSplit(a.root * b.root);
        out.push({ coef: a.coef.mul(b.coef).mul(s), root: m, pi: a.pi + b.pi });
      }
    }
    return new Exact(out);
  }

  isRational(): boolean {
    return this.terms.length === 0 || (this.terms.length === 1 && this.terms[0].root === 1 && this.terms[0].pi === 0);
  }

  /** Faqat isRational() bo'lsa */
  rational(): Fraction {
    return this.terms.length ? this.terms[0].coef : Fraction.ZERO;
  }

  isInteger(): boolean {
    return this.isRational() && this.rational().isInteger();
  }

  toNumber(): number {
    return this.terms.reduce((s, t) => s + t.coef.toNumber() * Math.sqrt(t.root) * Math.PI ** t.pi, 0);
  }

  toLatex(): string {
    if (!this.terms.length) return '0';
    return this.terms
      .map((t, i) => {
        const neg = t.coef.isNegative();
        const c = t.coef.abs();
        const sym = (t.root > 1 ? `\\sqrt{${t.root}}` : '') + (t.pi === 1 ? '\\pi' : t.pi > 1 ? `\\pi^{${t.pi}}` : '');
        let body: string;
        if (!sym) body = c.toLatex();
        else if (c.d === 1) body = (c.n === 1 ? '' : String(c.n)) + sym;
        else body = `\\frac{${c.n === 1 ? '' : c.n}${sym}}{${c.d}}`;
        if (i === 0) return (neg ? '-' : '') + body;
        return `${neg ? '-' : '+'} ${body}`;
      })
      .join(' ');
  }

  /** Oddiy matn (chizmadagi yozuvlar uchun): 5√2, 25π, 7/2 */
  toPlain(): string {
    if (!this.terms.length) return '0';
    return this.terms
      .map((t, i) => {
        const neg = t.coef.isNegative();
        const c = t.coef.abs();
        const sym = (t.root > 1 ? `√${t.root}` : '') + (t.pi === 1 ? 'π' : t.pi > 1 ? `π^${t.pi}` : '');
        const num = c.n === 1 && sym ? sym : `${c.n}${sym}`;
        const body = c.d === 1 ? num : `${num}/${c.d}`;
        if (i === 0) return (neg ? '−' : '') + body;
        return `${neg ? ' − ' : ' + '}${body}`;
      })
      .join('');
  }
}
