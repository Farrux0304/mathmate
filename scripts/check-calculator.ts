/**
 * Kalkulyatorni tekshirish: `npm run check:calculator` (`npm run check` tarkibida).
 * Qiymatlar (DEG/RAD), xatolar, ekrandagi yozuv, ⌫ bo'laklari, grafikdagi log va fizika javobi formati.
 * Biror tekshiruv o'tmasa — jarayon 1 kodi bilan tugaydi.
 */
import { evaluate, exprToTex, tokenize, type AngleMode } from '../src/features/calculator/engine';
import { MAIN_KEYS, SCIENTIFIC_KEYS } from '../src/features/calculator/keys';
import { compileFunction } from '../src/features/graph/compile';
import { distanceFormula } from '../src/features/physics/accelerated';
import { exactTex } from '../src/features/physics/format';
import { solvePhysics } from '../src/features/physics/solve';
import { Exact } from '../src/features/geometry/exact';
import { Fraction } from '../src/utils/fraction';

// Node.js global (loyihada @types/node yo'q — faqat kerakli qismi)
declare const process: { exit(code: number): never };

/** Aniq (===) teng bo'lishi kerak bo'lgan qiymatlar */
const EXACT: Array<[AngleMode, string, number]> = [
  ['deg', 'tan(45)', 1],
  ['deg', 'cot(45)', 1],
  ['deg', 'cot(90)', 0],
  ['deg', 'asin(0.5)', 30],
  ['deg', 'acos(0.5)', 60],
  ['deg', 'acos(-1)', 180],
  ['deg', 'atan(1)', 45],
  ['deg', 'asin(sin(90))', 90],
  ['rad', 'cot(pi/4)', 1],
  ['rad', 'sin(pi)', 0],
  ['deg', '5!', 120],
  ['deg', '0!', 1],
  ['deg', '-3!', -6],
  ['rad', '5!', 120],
  ['deg', 'abs(-3)', 3],
  ['deg', 'log10(1000)', 3],
  ['deg', 'log(e)', 1],
];

/** Suzuvchi nuqta aniqligida (1e-12) teng bo'lishi yetarli */
const NEAR: Array<[AngleMode, string, number]> = [
  ['deg', 'sin(30)', 0.5],
  ['deg', 'cot(30)', 1.7320508075688772],
  ['rad', 'asin(1)', 1.5707963267948966],
  ['rad', 'atan(1)', 0.7853981633974483],
  ['deg', '170! / 169!', 170],
];

const ERRORS: Array<[AngleMode, string, RegExp]> = [
  ['deg', 'cot(0)', /ctg bu burchakda aniqlanmagan/],
  ['deg', 'cot(180)', /ctg bu burchakda aniqlanmagan/],
  ['rad', 'cot(pi)', /ctg bu burchakda aniqlanmagan/],
  ['deg', 'tan(90)', /tg bu burchakda aniqlanmagan/],
  ['deg', 'asin(2)', /^Natija aniqlanmagan$/],
  ['rad', 'acos(-1.5)', /^Natija aniqlanmagan$/],
  ['deg', '171!', /170/],
  ['deg', '(-1)!', /musbat butun/],
  ['deg', '2.5!', /musbat butun/],
];

const TEX: Array<[string, string]> = [
  ['tan(45)', '\\operatorname{tg}\\left(45\\right)'],
  ['cot(45)', '\\operatorname{ctg}\\left(45\\right)'],
  ['asin(0.5)', '\\operatorname{arcsin}\\left(0.5\\right)'],
  ['acos(0.5)', '\\operatorname{arccos}\\left(0.5\\right)'],
  ['atan(1)', '\\operatorname{arctg}\\left(1\\right)'],
  ['log10(5)', '\\operatorname{lg}\\left(5\\right)'],
  ['log(5)', '\\ln\\left(5\\right)'],
  // Funksiyaning −1-darajasi arcsin bilan adashmasligi kerak
  ['sin(5)^(-1)', '{\\sin\\left(5\\right)}^{\\left(-1\\right)}'],
];

const LOG_ERROR = 'log o‘rniga ln (natural) yoki lg (o‘nli) yozing.';
/** Grafik: funksiya va x = 8 dagi qiymat; null — log noaniqligi xatosi */
const GRAPH: Array<[string, number | null]> = [
  ['log(x)', null],
  ['2log(x) + 1', null],
  ['log(max(x, 1))', null],
  ['ln(x) + log(x)', null],
  ['log(x', null],
  ['ln(x)', Math.log(8)],
  ['lg(x)', Math.log10(8)],
  ['log10(x)', Math.log10(8)],
  ['log(x, 2)', 3],
  ['2ln(x)', 2 * Math.log(8)],
  ['3tg(x)', 3 * Math.tan(8)],
  ['arctg(x)', Math.atan(8)],
  ['x!', 40320],
];

let failed = 0;
let passed = 0;

function check(name: string, ok: boolean, got: unknown) {
  if (ok) {
    passed++;
    console.log(`  ✓ ${name}  →  ${String(got)}`);
  } else {
    failed++;
    console.error(`  ✗ ${name}  →  ${String(got)}`);
  }
}

const message = (e: unknown) => (e instanceof Error ? e.message : String(e));

function value(expr: string, mode: AngleMode): number | string | null {
  try {
    return evaluate(expr, mode, 0).numeric;
  } catch (e) {
    return `xato: ${message(e)}`;
  }
}

console.log('Kalkulyator qiymatlari:');
for (const [mode, expr, expected] of EXACT) {
  const v = value(expr, mode);
  check(`${mode.toUpperCase()} ${expr} = ${expected}`, v === expected, v);
}
for (const [mode, expr, expected] of NEAR) {
  const v = value(expr, mode);
  check(`${mode.toUpperCase()} ${expr} ≈ ${expected}`, typeof v === 'number' && Math.abs(v - expected) < 1e-12, v);
}

console.log('\nXato xabarlari:');
for (const [mode, expr, pattern] of ERRORS) {
  try {
    check(`${mode.toUpperCase()} ${expr}: xato kutilgan`, false, evaluate(expr, mode, 0).text);
  } catch (e) {
    check(`${mode.toUpperCase()} ${expr}`, pattern.test(message(e)), message(e));
  }
}

console.log('\nEkrandagi yozuv:');
for (const [expr, expected] of TEX) {
  // math.js qavs ichida ba'zan ortiqcha bo'sh joy qo'yadi — u ko'rinishga ta'sir qilmaydi
  const tex = exprToTex(expr)?.replace(/\\left\( /g, '\\left(') ?? null;
  check(expr, tex === expected, tex);
}

console.log('\n⌫ bo‘laklari:');
for (const k of [...SCIENTIFIC_KEYS.flatMap((d) => (d.second ? [d, d.second] : [d])), ...MAIN_KEYS]) {
  // "^2" ataylab ikki bo'lak: tarixdan yuklanganda ^ va 2 alohida o'chadi
  if (k.insert === undefined || k.insert === '^2') continue;
  const t = tokenize(`5+${k.insert}`);
  check(k.label, t.length === 3 && t[2] === k.insert, t.join(' '));
}

console.log('\nGrafik:');
for (const [expr, expected] of GRAPH) {
  const r = compileFunction(expr);
  if (expected === null) check(expr, !r.ok && r.error === LOG_ERROR, r.ok ? 'xato chiqmadi' : r.error);
  else check(expr, r.ok && Math.abs(r.fn(8) - expected) < 1e-9, r.ok ? r.fn(8) : r.error);
}

console.log('\nFizika javobi:');
{
  const f = (raw: string, unit: string) => ({ raw, unit });
  const sol = solvePhysics(
    distanceFormula,
    { s: f('10', 'm'), v0: f('1', 'm/s'), a: f('2', 'm/s2'), t: f('', 's') },
    new Fraction(49, 5),
  );
  const a = sol.answers[0];
  check('s = 10, v₀ = 1, a = 2', a.tex.startsWith('t = \\frac{-1 + \\sqrt{41}}{2}\\,'), a.tex);
  check('taxminiy qiymat o‘zgarmagan', a.approx?.startsWith('2.7016') === true, a.approx);

  const half = new Fraction(1, 2);
  const sum = (p: Fraction, q: Fraction) => Exact.of(p).add(Exact.of(q, 5));
  const forms: Array<[string, Exact, string]> = [
    ['1/3 + √5/2', sum(new Fraction(1, 3), half), '\\frac{2 + 3\\sqrt{5}}{6}'],
    ['3 + √5', sum(new Fraction(3), Fraction.ONE), '3 + \\sqrt{5}'],
    ['√5/2', Exact.of(half, 5), '\\frac{\\sqrt{5}}{2}'],
    ['1/2', Exact.of(half), '0{,}5'],
  ];
  for (const [name, e, expected] of forms) check(name, exactTex(e) === expected, exactTex(e));
}

console.log(`\nNatija: ${passed} ta o‘tdi, ${failed} ta xato.`);
if (failed > 0) process.exit(1);
