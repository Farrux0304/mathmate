/**
 * Tengsizlik yechuvchisini tekshirish: `npm run check`.
 * Har bir misol uchun:
 *   1) javob matni kutilgan qiymatga aynan teng bo'lishi;
 *   2) sinov nuqtalarida (chegaralar atrofi, oraliqlar o'rtasi, uzoq nuqtalar) dastlabki tengsizlik
 *      qanoatlantirilishi javob to'plamiga tegishlilik bilan mos kelishi tekshiriladi.
 * Biror tekshiruv o'tmasa — jarayon 1 kodi bilan tugaydi.
 */
import { solve, SolveError } from '../src/features/solver/index';
import { parseInequality, type Op } from '../src/features/solver/solvers/inequality';
import type { Interval } from '../src/features/solver/types';

// Node.js global (loyihada @types/node yo'q — faqat kerakli qismi)
declare const process: { exit(code: number): never };

const CASES: Array<[string, string]> = [
  ['x^2 - 5x + 6 > 0', '(−∞; 2) ∪ (3; +∞)'],
  ['x^2 - 4x - 5 <= 0', '[−1; 5]'],
  ['-x^2 + 2x + 8 >= 0', '[−2; 4]'],
  ['x^2 + 2x + 5 > 0', 'barcha haqiqiy sonlar'],
  ['x^2 - 6x + 9 <= 0', 'x = 3'],
  ['x^2 - 6x + 9 > 0', 'x ≠ 3'],
  ['x^2 + 1 < 0', "yechim yo'q"],
  ['x^2 - 2x - 1 > 0', '(−∞; 1−√2) ∪ (1+√2; +∞)'],
  ['-2x + 6 < 0', '(3; +∞)'],
  ['3x - 9 >= 0', '[3; +∞)'],
  // Qo'shimcha holatlar: ≥/≤ belgilari, kasrlar, x qisqarishi, tenglama ko'rinishidagi yozuv
  ['x² − 4 ≥ 0', '(−∞; −2] ∪ [2; +∞)'],
  ['2x^2 - 3x - 2 < 0', '(−1/2; 2)'],
  ['x^2/2 - 2 <= 0', '[−2; 2]'],
  ['-x^2 + 4x - 4 < 0', 'x ≠ 2'],
  ['-x^2 + 4x - 4 >= 0', 'x = 2'],
  ['x^2 + x + 1 <= 0', "yechim yo'q"],
  ['x^2 - x - 1 >= 0', '(−∞; (1−√5)/2] ∪ [(1+√5)/2; +∞)'],
  ['2(x - 1) > x + 3', '(5; +∞)'],
  ['x/2 + 1 <= 3', '(−∞; 4]'],
  ['-3x >= 2', '(−∞; −2/3]'],
  ['x + 1 > x', 'barcha haqiqiy sonlar'],
  ['x^2 > x^2 + 1', "yechim yo'q"],
  ['x^2 > 2x', '(−∞; 0) ∪ (2; +∞)'],
];

/** Kutilgan xatolar (o'zbekcha xabar chiqishi kerak) */
const ERROR_CASES: Array<[string, RegExp]> = [
  ['1 < x < 3', /faqat bitta belgi/],
  ['x + y > 2', /bitta o‘zgaruvchi/],
  ['x^3 - 1 > 0', /daraja ≤ 2/],
  ['2 > 1', /o‘zgaruvchi/],
  ['x^2 = 4 > 0', /faqat bitta belgi|“=” belgisi/],
];

/** Tenglama yechuvchi buzilmaganini tekshirish */
const EQUATION_CASES: Array<[string, string]> = [
  ['x^2 - 5x + 6 = 0', 'x_1 = 3, \\quad x_2 = 2'],
  ['3x + 5 = 20', 'x = 5'],
];

let failed = 0;
let passed = 0;

function fail(msg: string) {
  failed++;
  console.error(`  ✗ ${msg}`);
}

function holds(op: Op, value: number): boolean {
  const eps = 1e-9;
  switch (op) {
    case '>':
      return value > eps;
    case '<':
      return value < -eps;
    case '>=':
      return value >= -eps;
    case '<=':
      return value <= eps;
  }
}

function inSet(set: Interval[], x: number): boolean {
  return set.some((iv) => {
    const okFrom = !iv.from || (iv.from.closed ? x >= iv.from.approx - 1e-12 : x > iv.from.approx);
    const okTo = !iv.to || (iv.to.closed ? x <= iv.to.approx + 1e-12 : x < iv.to.approx);
    return okFrom && okTo;
  });
}

/** Sinov nuqtalari: chegaralar, ularning atrofi, oraliqlar o'rtasi va uzoq nuqtalar */
function testPoints(set: Interval[], roots: number[]): number[] {
  const bounds = [...roots];
  for (const iv of set) {
    if (iv.from) bounds.push(iv.from.approx);
    if (iv.to) bounds.push(iv.to.approx);
  }
  const uniq = [...new Set(bounds.map((b) => Math.round(b * 1e9) / 1e9))].sort((a, b) => a - b);
  const pts = [-1000, -7.3, -1, -0.5, 0, 0.5, 1, 7.3, 1000];
  uniq.forEach((b, i) => {
    pts.push(b - 1e-4, b + 1e-4, b - 0.75, b + 0.75);
    if (i + 1 < uniq.length) pts.push((b + uniq[i + 1]) / 2);
  });
  return pts;
}

console.log('Tengsizliklar:');
for (const [input, expected] of CASES) {
  try {
    const sol = solve(input, 'auto');
    const ineq = parseInequality(input);
    const P = ineq.leftPoly.sub(ineq.rightPoly);
    const f = (x: number) => P.coeffs.reduceRight((acc, c) => acc * x + c.toNumber(), 0);

    if (sol.kind !== 'inequality' || !sol.set) {
      fail(`${input}: tengsizlik sifatida yechilmadi`);
      continue;
    }
    if (sol.answerText !== expected) {
      fail(`${input}: javob “${sol.answerText}”, kutilgan “${expected}”`);
      continue;
    }

    // Avto va Tengsizlik rejimlari bir xil javob berishi kerak
    const explicit = solve(input, 'inequality');
    if (explicit.answerText !== sol.answerText) {
      fail(`${input}: “Tengsizlik” rejimida boshqa javob chiqdi: ${explicit.answerText}`);
      continue;
    }

    // Chegaralar (ratsional bo'lsa) tengsizlikka aniq qo'yib tekshiriladi
    const exactBounds = sol.set.flatMap((iv) => [iv.from, iv.to]).filter((b) => b && !b.plain.includes('√'));
    for (const b of exactBounds) {
      if (!b) continue;
      const v = f(b.approx);
      if (holds(ineq.op, v) !== b.closed) {
        fail(`${input}: chegara ${b.plain} ${b.closed ? 'kirishi' : 'kirmasligi'} noto‘g‘ri`);
      }
    }

    const roots = sol.steps.flatMap((s) => s.figure?.points.map((p) => p.value) ?? []);
    let mismatch: number | null = null;
    for (const x of testPoints(sol.set, roots)) {
      if (holds(ineq.op, f(x)) !== inSet(sol.set, x)) {
        mismatch = x;
        break;
      }
    }
    if (mismatch !== null) {
      fail(`${input}: x = ${mismatch} nuqtada javob tengsizlikka mos kelmadi`);
      continue;
    }

    const hasFigure = sol.steps.some((s) => s.figure?.type === 'numberLine');
    if (!hasFigure) {
      fail(`${input}: son o‘qi chizmasi yo‘q`);
      continue;
    }
    if (P.degree === 2 && !sol.steps.some((s) => s.figure?.type === 'parabola')) {
      fail(`${input}: parabola sxemasi yo‘q`);
      continue;
    }

    passed++;
    console.log(`  ✓ ${input}  →  ${sol.answerText}`);
  } catch (e) {
    fail(`${input}: kutilmagan xato — ${e instanceof Error ? e.message : String(e)}`);
  }
}

console.log('\nXato xabarlari:');
for (const [input, pattern] of ERROR_CASES) {
  try {
    solve(input, 'inequality');
    fail(`${input}: xato kutilgan edi, lekin yechim chiqdi`);
  } catch (e) {
    if (e instanceof SolveError && pattern.test(e.message)) {
      passed++;
      console.log(`  ✓ ${input}  →  ${e.message}`);
    } else {
      fail(`${input}: boshqa xato — ${e instanceof Error ? e.message : String(e)}`);
    }
  }
}

console.log('\nTenglamalar (eski yechuvchi):');
for (const [input, expected] of EQUATION_CASES) {
  try {
    const sol = solve(input, 'auto');
    if (sol.answerTex === expected) {
      passed++;
      console.log(`  ✓ ${input}  →  ${sol.answerTex}`);
    } else {
      fail(`${input}: javob ${sol.answerTex}, kutilgan ${expected}`);
    }
  } catch (e) {
    fail(`${input}: kutilmagan xato — ${e instanceof Error ? e.message : String(e)}`);
  }
}

console.log(`\nNatija: ${passed} ta o‘tdi, ${failed} ta xato.`);
if (failed > 0) process.exit(1);
