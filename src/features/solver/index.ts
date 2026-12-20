import { parseEquation } from './parser';
import { looksLikeInequality, solveInequality } from './solvers/inequality';
import { solveLinear } from './solvers/linear';
import { solveQuadratic } from './solvers/quadratic';
import { looksLikeSqrt, simplifySqrt } from './solvers/sqrtSimplify';
import { SolveError, type ProblemKind, type Solution } from './types';

export type SolveMode = 'auto' | ProblemKind;

export const MODE_LABELS: Record<SolveMode, string> = {
  auto: 'Avto',
  linear: 'Chiziqli',
  quadratic: 'Kvadrat',
  inequality: 'Tengsizlik',
  sqrt: '√ ildiz',
};

export const EXAMPLES: Record<ProblemKind, string[]> = {
  linear: ['3x + 5 = 20', '2(x - 3) = x + 4', 'x/2 + 1 = 4'],
  quadratic: ['x^2 - 5x + 6 = 0', '2x^2 + 3x - 2 = 0', 'x^2 + 4x + 13 = 0', 'x^2 - 2x - 1 = 0'],
  inequality: ['x^2 - 5x + 6 > 0', 'x^2 - 4x - 5 <= 0', '-x^2 + 2x + 8 >= 0', 'x^2 - 2x - 1 > 0', '-2x + 6 < 0'],
  sqrt: ['√72', '3√50', '√180'],
};

/**
 * Kiritilgan masalani aniqlaydi va mos algoritm bilan yechadi.
 * Butunlay oflayn — hech qanday tarmoq yoki AI ishlatilmaydi.
 */
export function solve(input: string, mode: SolveMode = 'auto'): Solution {
  const text = input.trim();
  if (!text) throw new SolveError('Avval masalani kiriting.');

  if (mode === 'sqrt' || (mode === 'auto' && looksLikeSqrt(text))) {
    return simplifySqrt(text);
  }

  const isInequality = looksLikeInequality(text);
  if (mode === 'inequality' || (mode === 'auto' && isInequality)) {
    if (!isInequality) {
      throw new SolveError('Tengsizlik belgisi topilmadi. >, <, ≥ yoki ≤ belgisidan foydalaning. Masalan: x^2 − 4 > 0');
    }
    return solveInequality(text);
  }
  if (isInequality) {
    throw new SolveError('Bu tengsizlik. “Tengsizlik” yoki “Avto” rejimini tanlang.');
  }

  if (!text.includes('=')) {
    throw new SolveError('Tenglamada “=” belgisi bo‘lishi kerak. Masalan: 3x + 5 = 20');
  }

  const eq = parseEquation(text);
  const degree = eq.leftPoly.sub(eq.rightPoly).degree;

  if (degree > 2) {
    throw new SolveError('Hozircha faqat chiziqli va kvadrat tenglamalar yechiladi (daraja ≤ 2).');
  }

  if (mode === 'linear' && degree === 2) {
    throw new SolveError('Bu kvadrat tenglama. “Kvadrat” yoki “Avto” rejimini tanlang.');
  }
  if (mode === 'quadratic' && degree < 2) {
    throw new SolveError('Bu kvadrat tenglama emas (x² qatnashmagan). “Chiziqli” yoki “Avto” rejimini tanlang.');
  }

  return degree === 2 ? solveQuadratic(eq) : solveLinear(eq);
}

export { SolveError };
export type { Solution };
