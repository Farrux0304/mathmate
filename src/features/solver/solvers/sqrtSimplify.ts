import { approx } from '../../../utils/format';
import { normalizeInput } from '../parser';
import { SolveError, type Solution, type Step } from '../types';
import { factorize, factorsLatex, radicalLatex, squareSplit } from './common';

const SQRT_RE = /^(\d+)?\s*\*?\s*(?:√|sqrt)\s*(?:\(\s*(\d+)\s*\)|(\d+))$/i;

/** Matn kvadrat ildiz ifodasi ekanini tekshiradi: √72, 3√50, sqrt(18) */
export function looksLikeSqrt(input: string): boolean {
  const s = normalizeInput(input);
  return /√|sqrt/i.test(s) && !s.includes('=');
}

/** k√n ni soddalashtirish: √72 = 6√2 */
export function simplifySqrt(input: string): Solution {
  const s = normalizeInput(input).replace(/\s+/g, '');
  const match = s.match(SQRT_RE);
  if (!match) {
    throw new SolveError('Ildizni shunday yozing: √72, 3√50 yoki sqrt(18) (ildiz ostida butun musbat son).');
  }
  const k = match[1] ? Number(match[1]) : 1;
  const n = Number(match[2] ?? match[3]);
  if (!Number.isSafeInteger(n) || n > 1e12) throw new SolveError('Son juda katta.');

  const problemTex = `${k === 1 ? '' : k}\\sqrt{${n}}`;
  const steps: Step[] = [{ tex: problemTex, note: 'Berilgan ifoda.' }];
  const base = { kind: 'sqrt' as const, title: 'Kvadrat ildizni soddalashtirish', problemTex };

  if (k === 0) {
    steps.push({ tex: `0 \\cdot \\sqrt{${n}} = 0`, note: 'Nolga ko‘paytirilgan har qanday son nolga teng.' });
    return { ...base, steps, answerTex: '0' };
  }
  if (n === 0 || n === 1) {
    steps.push({ tex: `\\sqrt{${n}} = ${n}`, note: `${n} ning kvadrat ildizi o‘ziga teng.` });
    return { ...base, steps, answerTex: `${k * n}` };
  }

  const factors = factorize(n);
  steps.push({
    tex: `${n} = ${factorsLatex(factors)}`,
    note: 'Ildiz ostidagi sonni tub ko‘paytuvchilarga ajratamiz.',
  });

  const { s: out, m: inside } = squareSplit(n);

  if (out === 1) {
    steps.push({
      tex: `\\sqrt{${n}}`,
      note: 'Juft darajali tub ko‘paytuvchi yo‘q — ildiz ostidan hech narsa chiqmaydi. Ifoda allaqachon eng sodda ko‘rinishda.',
    });
    return {
      ...base,
      steps,
      answerTex: problemTex,
      extra: `Taxminan: ${approx(k * Math.sqrt(n))}`,
    };
  }

  const sq = out * out;
  if (inside === 1) {
    steps.push({
      tex: `\\sqrt{${n}} = \\sqrt{${out}^2} = ${out}`,
      note: `${n} — to‘liq kvadrat, chunki ${out}² = ${n}.`,
    });
  } else {
    steps.push({
      tex: `\\sqrt{${n}} = \\sqrt{${sq} \\cdot ${inside}}`,
      note: `Eng katta to‘liq kvadrat ko‘paytuvchini ajratamiz: ${sq} = ${out}².`,
    });
    steps.push({
      tex: `\\sqrt{${sq} \\cdot ${inside}} = \\sqrt{${sq}} \\cdot \\sqrt{${inside}}`,
      note: 'Xossa: √(a·b) = √a · √b.',
    });
    steps.push({
      tex: `\\sqrt{${sq}} \\cdot \\sqrt{${inside}} = ${radicalLatex(out, inside)}`,
      note: `√${sq} = ${out}, ${inside} esa ildiz ostida qoladi.`,
    });
  }

  const finalCoef = k * out;
  if (k !== 1) {
    steps.push({
      tex: `${k} \\cdot ${radicalLatex(out, inside)} = ${radicalLatex(finalCoef, inside)}`,
      note: 'Ildiz oldidagi koeffitsiyentlarni ko‘paytiramiz.',
    });
  }

  return {
    ...base,
    steps,
    answerTex: `${problemTex} = ${radicalLatex(finalCoef, inside)}`,
    extra: inside === 1 ? undefined : `Taxminan: ${approx(finalCoef * Math.sqrt(inside))}`,
  };
}
