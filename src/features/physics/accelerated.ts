import { Fraction } from '../../utils/fraction';
import { Exact } from '../geometry/exact';
import { chain } from '../geometry/helpers';
import { exactTex, texNum, texVal } from './format';
import { PhysicsError, type FormulaDef, type Quantity, type Step } from './types';

/** Tekis tezlanuvchan harakat formulalari (ko'paytma emas — alohida yechiladi) */

const v = (sign: Quantity['sign'] = 'any'): Quantity => ({ key: 'v', sym: 'v', plain: 'v', name: 'oxirgi tezlik', dim: 'speed', sign });
const v0 = (sign: Quantity['sign'] = 'any'): Quantity => ({
  key: 'v0',
  sym: 'v_0',
  plain: 'v₀',
  name: 'boshlang‘ich tezlik',
  dim: 'speed',
  sign,
});
const A: Quantity = { key: 'a', sym: 'a', plain: 'a', name: 'tezlanish', dim: 'accel', sign: 'any' };
const T: Quantity = { key: 't', sym: 't', plain: 't', name: 'vaqt', dim: 'time', sign: 'positive' };
const S = (sign: Quantity['sign'] = 'any'): Quantity => ({ key: 's', sym: 's', plain: 's', name: 'yo‘l (ko‘chish)', dim: 'length', sign });

const half = new Fraction(1, 2);
const ex = (f: Fraction) => Exact.of(f);
const notZero = (f: Fraction, msg: string) => {
  if (f.isZero()) throw new PhysicsError(msg);
};

/** v = v₀ + at */
export const velocityFormula: FormulaDef = {
  id: 'v=v0+at',
  tex: 'v = v_0 + at',
  note: 'Tekis tezlanuvchan harakatda tezlik har sekundda a ga o‘zgaradi.',
  quantities: [v(), v0(), A, T],
  solve: (unknown, { si, unitTex }) => {
    const V = (k: string) => texVal(si[k]);
    const steps: Step[] = [];
    let value: Exact;
    switch (unknown) {
      case 'v': {
        value = ex(si.v0.add(si.a.mul(si.t)));
        steps.push({ tex: chain('v', `${V('v0')} + ${V('a')} \\cdot ${V('t')}`, `${exactTex(value)}${unitTex}`), note: 'Qiymatlarni qo‘yib hisoblaymiz.' });
        break;
      }
      case 'v0': {
        steps.push({ tex: 'v_0 = v - at', note: 'at ni tenglikning boshqa tomoniga o‘tkazamiz.' });
        value = ex(si.v.sub(si.a.mul(si.t)));
        steps.push({ tex: chain('v_0', `${V('v')} - ${V('a')} \\cdot ${V('t')}`, `${exactTex(value)}${unitTex}`), note: 'Qiymatlarni qo‘yib hisoblaymiz.' });
        break;
      }
      case 'a': {
        steps.push({ tex: 'a = \\frac{v - v_0}{t}', note: 'v₀ ni ayirib, ikkala tomonni t ga bo‘lamiz.' });
        const dv = si.v.sub(si.v0);
        value = ex(dv.div(si.t));
        steps.push({
          tex: chain('a', `\\frac{${V('v')} - ${V('v0')}}{${V('t')}}`, `\\frac{${texNum(dv)}}{${V('t')}}`, `${exactTex(value)}${unitTex}`),
          note: 'Qiymatlarni qo‘yib hisoblaymiz.',
        });
        break;
      }
      default: {
        notZero(si.a, 'Tezlanish a = 0 bo‘lsa, tezlik o‘zgarmaydi — vaqtni bu formula bilan topib bo‘lmaydi (nolga bo‘lish).');
        steps.push({ tex: 't = \\frac{v - v_0}{a}', note: 'v₀ ni ayirib, ikkala tomonni a ga bo‘lamiz.' });
        const dv = si.v.sub(si.v0);
        value = ex(dv.div(si.a));
        steps.push({
          tex: chain('t', `\\frac{${V('v')} - ${V('v0')}}{${V('a')}}`, `\\frac{${texNum(dv)}}{${V('a')}}`, `${exactTex(value)}${unitTex}`),
          note: 'Qiymatlarni qo‘yib hisoblaymiz.',
        });
      }
    }
    return { steps, value };
  },
};

/** s = v₀t + at²/2 */
export const distanceFormula: FormulaDef = {
  id: 's=v0t+at2/2',
  tex: 's = v_0 t + \\frac{a t^2}{2}',
  note: 'Tekis tezlanuvchan harakatda bosib o‘tilgan yo‘l (ko‘chish).',
  quantities: [S(), v0(), A, T],
  solve: (unknown, { si, unitTex }) => {
    const V = (k: string) => texVal(si[k]);
    const steps: Step[] = [];
    let value: Exact;
    switch (unknown) {
      case 's': {
        const p1 = si.v0.mul(si.t);
        const p2 = si.a.mul(si.t.mul(si.t)).mul(half);
        value = ex(p1.add(p2));
        steps.push({
          tex: chain('s', `${V('v0')} \\cdot ${V('t')} + \\frac{${V('a')} \\cdot ${V('t')}^2}{2}`, `${texNum(p1)} + ${texVal(p2)}`, `${exactTex(value)}${unitTex}`),
          note: 'Qiymatlarni qo‘yib, har bir qo‘shiluvchini alohida hisoblaymiz.',
        });
        break;
      }
      case 'v0': {
        steps.push({ tex: 'v_0 = \\frac{s}{t} - \\frac{a t}{2}', note: 'at²/2 ni o‘ng tomonga o‘tkazib, ikkala tomonni t ga bo‘lamiz.' });
        const p1 = si.s.div(si.t);
        const p2 = si.a.mul(si.t).mul(half);
        value = ex(p1.sub(p2));
        steps.push({
          tex: chain('v_0', `\\frac{${V('s')}}{${V('t')}} - \\frac{${V('a')} \\cdot ${V('t')}}{2}`, `${texNum(p1)} - ${texVal(p2)}`, `${exactTex(value)}${unitTex}`),
          note: 'Qiymatlarni qo‘yib hisoblaymiz.',
        });
        break;
      }
      case 'a': {
        steps.push({ tex: 'a = \\frac{2(s - v_0 t)}{t^2}', note: 'v₀t ni o‘tkazamiz, ikkala tomonni 2 ga ko‘paytirib, t² ga bo‘lamiz.' });
        const inner = si.s.sub(si.v0.mul(si.t));
        const t2 = si.t.mul(si.t);
        value = ex(inner.mul(2).div(t2));
        steps.push({
          tex: chain('a', `\\frac{2(${V('s')} - ${V('v0')} \\cdot ${V('t')})}{${V('t')}^2}`, `\\frac{2 \\cdot ${texVal(inner)}}{${texNum(t2)}}`, `${exactTex(value)}${unitTex}`),
          note: 'Qiymatlarni qo‘yib hisoblaymiz.',
        });
        break;
      }
      default: {
        // t noma'lum
        if (si.a.isZero()) {
          notZero(si.v0, 'a = 0 va v₀ = 0 bo‘lsa, jism harakatlanmaydi — vaqtni topib bo‘lmaydi.');
          steps.push({ tex: 't = \\frac{s}{v_0}', note: 'a = 0 bo‘lgani uchun harakat tekis: s = v₀t.' });
          value = ex(si.s.div(si.v0));
          steps.push({ tex: chain('t', `\\frac{${V('s')}}{${V('v0')}}`, `${exactTex(value)}${unitTex}`), note: 'Qiymatlarni qo‘yamiz.' });
          break;
        }
        steps.push({
          tex: '\\frac{a}{2} t^2 + v_0 t - s = 0',
          note: 't ga nisbatan kvadrat tenglama hosil bo‘ladi.',
        });
        const D = si.v0.mul(si.v0).add(si.a.mul(si.s).mul(2));
        steps.push({
          tex: chain('D', 'v_0^2 + 2as', `${V('v0')}^2 + 2 \\cdot ${V('a')} \\cdot ${V('s')}`, texNum(D)),
          note: 'Diskriminant: D = B² − 4AC, bu yerda A = a/2, B = v₀, C = −s.',
        });
        if (D.isNegative()) {
          throw new PhysicsError('D < 0: bunday tezlanish bilan jism bu masofaga yetib bormaydi. Qiymatlarni tekshiring.');
        }
        const R = Exact.sqrt(D);
        const inv = Fraction.ONE.div(si.a);
        const t1 = ex(si.v0.neg()).add(R).scale(inv);
        const t2 = ex(si.v0.neg()).add(R.scale(-1)).scale(inv);
        steps.push({
          tex: chain('t_{1,2}', '\\frac{-v_0 \\pm \\sqrt{D}}{a}', `\\frac{${texNum(si.v0.neg())} \\pm ${exactTex(R)}}{${V('a')}}`),
          note: 'Kvadrat tenglama ildizlari formulasi.',
        });
        const candidates = [t1, t2].filter((r) => r.toNumber() > 1e-12).sort((p, q) => p.toNumber() - q.toNumber());
        if (!candidates.length) {
          throw new PhysicsError('Ikkala ildiz ham musbat emas — vaqt manfiy bo‘lishi mumkin emas. Qiymatlarni tekshiring.');
        }
        value = candidates[0];
        steps.push({
          tex: `t_1 = ${exactTex(t1)}, \\quad t_2 = ${exactTex(t2)}`,
          note: 'Vaqt musbat bo‘lishi kerak — musbat (eng kichik) ildizni olamiz.',
        });
        steps.push({ tex: `t = ${exactTex(value)}${unitTex}`, note: 'Javob.' });
      }
    }
    return { steps, value };
  },
};

/** v² = v₀² + 2as */
export const timelessFormula: FormulaDef = {
  id: 'v2=v02+2as',
  tex: 'v^2 = v_0^2 + 2as',
  note: 'Vaqt noma’lum bo‘lganda ishlatiladigan formula (tezlik modullari olinadi).',
  quantities: [v('nonneg'), v0('nonneg'), A, S()],
  solve: (unknown, { si, unitTex }) => {
    const V = (k: string) => texVal(si[k]);
    const steps: Step[] = [];
    let value: Exact;
    const sqrtOf = (X: Fraction) => {
      if (X.isNegative()) throw new PhysicsError('Ildiz ostida manfiy son chiqdi — bunday harakat bo‘lishi mumkin emas. Qiymatlarni tekshiring.');
      return Exact.sqrt(X);
    };
    switch (unknown) {
      case 'v': {
        steps.push({ tex: 'v = \\sqrt{v_0^2 + 2as}', note: 'Ikkala tomondan kvadrat ildiz olamiz (tezlik moduli).' });
        const X = si.v0.mul(si.v0).add(si.a.mul(si.s).mul(2));
        value = sqrtOf(X);
        steps.push({
          tex: chain('v', `\\sqrt{${V('v0')}^2 + 2 \\cdot ${V('a')} \\cdot ${V('s')}}`, `\\sqrt{${texNum(X)}}`, `${exactTex(value)}${unitTex}`),
          note: 'Qiymatlarni qo‘yib hisoblaymiz.',
        });
        break;
      }
      case 'v0': {
        steps.push({ tex: 'v_0 = \\sqrt{v^2 - 2as}', note: '2as ni o‘tkazib, kvadrat ildiz olamiz.' });
        const X = si.v.mul(si.v).sub(si.a.mul(si.s).mul(2));
        value = sqrtOf(X);
        steps.push({
          tex: chain('v_0', `\\sqrt{${V('v')}^2 - 2 \\cdot ${V('a')} \\cdot ${V('s')}}`, `\\sqrt{${texNum(X)}}`, `${exactTex(value)}${unitTex}`),
          note: 'Qiymatlarni qo‘yib hisoblaymiz.',
        });
        break;
      }
      case 'a': {
        notZero(si.s, 'Nolga bo‘lish: s (yo‘l) nolga teng bo‘lishi mumkin emas.');
        steps.push({ tex: 'a = \\frac{v^2 - v_0^2}{2s}', note: 'v₀² ni o‘tkazib, ikkala tomonni 2s ga bo‘lamiz.' });
        const dv = si.v.mul(si.v).sub(si.v0.mul(si.v0));
        value = ex(dv.div(si.s.mul(2)));
        steps.push({
          tex: chain('a', `\\frac{${V('v')}^2 - ${V('v0')}^2}{2 \\cdot ${V('s')}}`, `\\frac{${texNum(dv)}}{${texNum(si.s.mul(2))}}`, `${exactTex(value)}${unitTex}`),
          note: 'Qiymatlarni qo‘yib hisoblaymiz.',
        });
        break;
      }
      default: {
        notZero(si.a, 'Nolga bo‘lish: a = 0 bo‘lsa, yo‘lni bu formula bilan topib bo‘lmaydi.');
        steps.push({ tex: 's = \\frac{v^2 - v_0^2}{2a}', note: 'v₀² ni o‘tkazib, ikkala tomonni 2a ga bo‘lamiz.' });
        const dv = si.v.mul(si.v).sub(si.v0.mul(si.v0));
        value = ex(dv.div(si.a.mul(2)));
        steps.push({
          tex: chain('s', `\\frac{${V('v')}^2 - ${V('v0')}^2}{2 \\cdot ${V('a')}}`, `\\frac{${texNum(dv)}}{${texNum(si.a.mul(2))}}`, `${exactTex(value)}${unitTex}`),
          note: 'Qiymatlarni qo‘yib hisoblaymiz.',
        });
      }
    }
    return { steps, value };
  },
};
