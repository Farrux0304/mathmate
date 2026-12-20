import { Fraction } from '../../utils/fraction';
import { Exact } from '../geometry/exact';
import { chain } from '../geometry/helpers';
import { exactTex, texNum, texVal } from './format';
import { PhysicsError, type FormulaDef, type Quantity, type Step } from './types';

/** g — erkin tushish tezlanishi (sozlamadan olinadi, maydon emas) */
export const G_QUANTITY: Quantity = {
  key: 'g',
  sym: 'g',
  plain: 'g',
  name: 'erkin tushish tezlanishi',
  dim: 'accel',
  sign: 'positive',
};

interface Factor {
  key: string;
  /** Daraja: 1, -1 (maxrajda) yoki 2 (kvadrat) */
  exp: 1 | -1 | 2;
}

interface MonomialSpec {
  id: string;
  tex: string;
  note: string;
  quantities: Quantity[];
  usesG?: boolean;
  /** Chap tomondagi kattalik: lhs = k · Π factor^exp */
  lhs: string;
  k?: Fraction;
  factors: Factor[];
}

/**
 * "lhs = k · x^a · y^b ..." ko'rinishidagi formula (v = s/t, F = ma, h = gt²/2 ...).
 * Istalgan kattalik avtomatik ajratiladi: masalan h = gt²/2 dan t = √(2h/g).
 */
export function monomialFormula(spec: MonomialSpec): FormulaDef {
  const k = spec.k ?? Fraction.ONE;
  const all: Quantity[] = spec.usesG ? [...spec.quantities, G_QUANTITY] : spec.quantities;
  const q = (key: string) => all.find((x) => x.key === key)!;

  return {
    id: spec.id,
    tex: spec.tex,
    note: spec.note,
    quantities: spec.quantities,
    usesG: spec.usesG,
    solve: (unknown, { si, unitTex }) => {
      // Tenglamani 1 = k · lhs⁻¹ · Π factor^exp ko'rinishida olamiz
      const terms: Factor[] = [{ key: spec.lhs, exp: -1 }, ...spec.factors];
      const x = terms.find((t) => t.key === unknown);
      if (!x) throw new PhysicsError('Bu kattalikni ushbu formuladan topib bo‘lmaydi.');
      const s = Math.sign(x.exp);
      const power = Math.abs(x.exp);

      // x^power = k^(−s) · Π (boshqalar)^(−s·exp)
      const others = terms.filter((t) => t.key !== unknown).map((t) => ({ key: t.key, e: -s * t.exp }));
      const coef = s > 0 ? Fraction.ONE.div(k) : k;
      const num = others.filter((o) => o.e > 0);
      const den = others.filter((o) => o.e < 0).map((o) => ({ key: o.key, e: -o.e }));

      const powTex = (base: string, e: number) => (e === 2 ? `${base}^2` : base);
      const build = (part: (o: { key: string; e: number }) => string, joiner: string) => {
        const top = [...(coef.n !== 1 ? [String(coef.n)] : []), ...num.map(part)];
        const bottom = [...(coef.d !== 1 ? [String(coef.d)] : []), ...den.map(part)];
        const topTex = top.length ? top.join(joiner) : '1';
        return bottom.length ? `\\frac{${topTex}}{${bottom.join(joiner)}}` : topTex;
      };

      const symTex = build((o) => powTex(q(o.key).sym, o.e), ' ');
      const valTex = build((o) => powTex(texVal(si[o.key]), o.e), ' \\cdot ');

      // Nolga bo'lishni tekshirish
      for (const o of den) {
        if (si[o.key].isZero()) {
          throw new PhysicsError(`Nolga bo‘lish: ${q(o.key).plain} (${q(o.key).name}) nolga teng bo‘lishi mumkin emas.`);
        }
      }

      let rhs = coef;
      for (const o of num) rhs = rhs.mul(si[o.key].pow(o.e));
      for (const o of den) rhs = rhs.div(si[o.key].pow(o.e));

      const X = q(unknown);
      const steps: Step[] = [];
      if (unknown !== spec.lhs) {
        steps.push({
          tex: `${power === 2 ? `${X.sym}^2` : X.sym} = ${symTex}`,
          note: `Formuladan ${X.name}ni (${X.plain}) ajratib olamiz.`,
        });
      }

      if (power === 2) {
        if (rhs.isNegative()) throw new PhysicsError('Ildiz ostida manfiy son chiqdi — qiymatlarni tekshiring.');
        steps.push({ tex: `${X.sym} = \\sqrt{${symTex}}`, note: 'Ikkala tomondan kvadrat ildiz olamiz.' });
        const value = Exact.sqrt(rhs);
        steps.push({
          tex: chain(X.sym, `\\sqrt{${valTex}}`, `\\sqrt{${texNum(rhs)}}`, `${exactTex(value)}${unitTex}`),
          note: 'SI birliklardagi qiymatlarni qo‘yib hisoblaymiz.',
        });
        return { steps, value };
      }

      const value = Exact.of(rhs);
      steps.push({
        tex: chain(X.sym, valTex, `${exactTex(value)}${unitTex}`),
        note: 'SI birliklardagi qiymatlarni qo‘yib hisoblaymiz.',
      });
      return { steps, value };
    },
  };
}
