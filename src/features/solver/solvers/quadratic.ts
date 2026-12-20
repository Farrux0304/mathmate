import { Fraction, gcd, lcm } from '../../../utils/fraction';
import { approx } from '../../../utils/format';
import { toLatex, type ParsedEquation } from '../parser';
import { Poly } from '../polynomial';
import type { Solution, Step } from '../types';
import { radicalLatex, squareSplit } from './common';

const paren = (n: number) => (n < 0 ? `(${n})` : `${n}`);

/** (p ± q√m) / d ko'rinishini LaTeX'da yozadi; d > 0 */
function rootsLatex(p: number, q: number, m: number, d: number, imaginary = false): string {
  const rad = imaginary ? (m === 1 ? `${q === 1 ? '' : q}i` : `${q === 1 ? '' : q}i\\sqrt{${m}}`) : radicalLatex(q, m);
  const numerator = p === 0 ? `\\pm ${rad}` : `${p} \\pm ${rad}`;
  if (d === 1) return numerator;
  if (p === 0) return `\\pm \\frac{${rad}}{${d}}`;
  return `\\frac{${numerator}}{${d}}`;
}

/** Kvadrat tenglama: ax² + bx + c = 0, diskriminant orqali */
export function solveQuadratic(eq: ParsedEquation): Solution {
  const v = eq.variable;
  const steps: Step[] = [];
  steps.push({ tex: eq.tex, note: 'Berilgan tenglama.' });

  let P: Poly = eq.leftPoly.sub(eq.rightPoly);
  const alreadyStandard = eq.rightPoly.degree === -Infinity && toLatex(eq.left) === P.toLatex(v);
  if (!alreadyStandard) {
    steps.push({
      tex: `${P.toLatex(v)} = 0`,
      note: `Barcha hadlarni chap tomonga o‘tkazib, o‘xshash hadlarni ixchamlaymiz. Standart ko‘rinish: a${v}² + b${v} + c = 0.`,
    });
  }

  // Kasr koeffitsiyentlardan qutulish
  const denomLcm = P.coeffs.reduce((acc, c) => lcm(acc, c.d), 1);
  if (denomLcm > 1) {
    P = P.scale(new Fraction(denomLcm));
    steps.push({
      tex: `${P.toLatex(v)} = 0`,
      note: `Kasrlardan qutulish uchun ikkala tomonni ${denomLcm} ga ko‘paytiramiz.`,
    });
  }

  // a manfiy bo'lsa — −1 ga ko'paytiramiz
  if (P.coef(2).isNegative()) {
    P = P.neg();
    steps.push({
      tex: `${P.toLatex(v)} = 0`,
      note: `Qulaylik uchun ikkala tomonni −1 ga ko‘paytiramiz (${v}² oldidagi son musbat bo‘lsin).`,
    });
  }

  // Umumiy bo'luvchiga qisqartirish
  const g = P.coeffs.reduce((acc, c) => gcd(acc, c.n), 0);
  if (g > 1) {
    P = P.scale(new Fraction(1, g));
    steps.push({
      tex: `${P.toLatex(v)} = 0`,
      note: `Barcha koeffitsiyentlar ${g} ga bo‘linadi — ikkala tomonni ${g} ga bo‘lib soddalashtiramiz.`,
    });
  }

  const a = P.coef(2).n;
  const b = P.coef(1).n;
  const c = P.coef(0).n;

  steps.push({
    tex: `a = ${a}, \\quad b = ${b}, \\quad c = ${c}`,
    note: 'Koeffitsiyentlarni aniqlaymiz.',
  });

  const D = b * b - 4 * a * c;
  steps.push({
    tex: `\\begin{aligned} D &= b^2 - 4ac \\\\ &= ${paren(b)}^2 - 4 \\cdot ${paren(a)} \\cdot ${paren(c)} \\\\ &= ${D} \\end{aligned}`,
    note: 'Diskriminantni hisoblaymiz.',
  });

  const base = { kind: 'quadratic' as const, title: 'Kvadrat tenglama', problemTex: eq.tex };
  const twoA = 2 * a;

  // D = 0 — bitta ildiz
  if (D === 0) {
    const x = new Fraction(-b, twoA);
    steps.push({
      tex: `D = 0`,
      note: 'Diskriminant nolga teng, demak tenglama bitta (ikki karrali) ildizga ega.',
    });
    steps.push({
      tex: `\\begin{aligned} ${v} &= \\frac{-b}{2a} \\\\ &= \\frac{${-b}}{2 \\cdot ${paren(a)}} = ${x.toLatex()} \\end{aligned}`,
      note: 'Ildiz formulasi: x = −b / (2a).',
    });
    return {
      ...base,
      steps,
      answerTex: `${v} = ${x.toLatex()}`,
      extra: x.isInteger() ? undefined : `Taxminan: ${v} ≈ ${approx(x.toNumber())}`,
    };
  }

  const absD = Math.abs(D);
  const { s, m } = squareSplit(absD);

  // D < 0 — haqiqiy ildiz yo'q
  if (D < 0) {
    steps.push({
      tex: `D = ${D} < 0`,
      note: 'Diskriminant manfiy, demak tenglama haqiqiy sonlarda yechimga ega emas.',
    });
    const k = gcd(gcd(b, s), twoA);
    steps.push({
      tex: `\\begin{aligned} ${v}_{1,2} &= \\frac{-b \\pm i\\sqrt{|D|}}{2a} \\\\ &= ${rootsLatex(-b / k, s / k, m, twoA / k, true)} \\end{aligned}`,
      note: '(Qo‘shimcha) Kompleks sonlar to‘plamida ildizlar shunday bo‘ladi (i² = −1).',
    });
    return {
      ...base,
      steps,
      answerTex: '\\text{Haqiqiy ildiz yo‘q}',
      extra: 'D < 0 bo‘lgani uchun haqiqiy yechim mavjud emas.',
    };
  }

  // D > 0 — ikkita ildiz
  steps.push({
    tex: `D = ${D} > 0`,
    note: 'Diskriminant musbat, demak tenglama ikkita har xil haqiqiy ildizga ega.',
  });
  steps.push({
    tex: `\\begin{aligned} ${v}_{1,2} &= \\frac{-b \\pm \\sqrt{D}}{2a} \\\\ &= \\frac{${-b} \\pm \\sqrt{${D}}}{2 \\cdot ${paren(a)}} \\end{aligned}`,
    note: 'Kvadrat tenglama ildizlari formulasiga qiymatlarni qo‘yamiz.',
  });

  if (m === 1) {
    // To'liq kvadrat — ildizlar ratsional
    steps.push({ tex: `\\sqrt{${D}} = ${s}`, note: `${D} — to‘liq kvadrat: ${s}² = ${D}.` });
    const x1 = new Fraction(-b + s, twoA);
    const x2 = new Fraction(-b - s, twoA);
    steps.push({
      tex: `${v}_1 = \\frac{${-b} + ${s}}{${twoA}} = ${x1.toLatex()}`,
      note: 'Birinchi ildiz (+ ishora bilan).',
    });
    steps.push({
      tex: `${v}_2 = \\frac{${-b} - ${s}}{${twoA}} = ${x2.toLatex()}`,
      note: 'Ikkinchi ildiz (− ishora bilan).',
    });
    // Viet teoremasi orqali tekshiruv
    const sum = x1.add(x2);
    const prod = x1.mul(x2);
    steps.push({
      tex: `\\begin{aligned} ${v}_1 + ${v}_2 &= ${sum.toLatex()} = -\\frac{b}{a} \\;\\checkmark \\\\ ${v}_1 \\cdot ${v}_2 &= ${prod.toLatex()} = \\frac{c}{a} \\;\\checkmark \\end{aligned}`,
      note: 'Tekshiruv (Viet teoremasi): ildizlar yig‘indisi −b/a ga, ko‘paytmasi c/a ga teng.',
    });
    const approxText = [x1, x2].some((x) => !x.isInteger())
      ? `Taxminan: ${v}₁ ≈ ${approx(x1.toNumber())}, ${v}₂ ≈ ${approx(x2.toNumber())}`
      : undefined;
    return {
      ...base,
      steps,
      answerTex: `${v}_1 = ${x1.toLatex()}, \\quad ${v}_2 = ${x2.toLatex()}`,
      extra: approxText,
    };
  }

  // Irratsional ildizlar
  if (s > 1) {
    steps.push({
      tex: `\\sqrt{${D}} = \\sqrt{${s * s} \\cdot ${m}} = ${radicalLatex(s, m)}`,
      note: `Ildiz ostidan to‘liq kvadratni chiqaramiz: ${s * s} = ${s}².`,
    });
  }
  const k = gcd(gcd(b, s), twoA);
  const unreduced = rootsLatex(-b, s, m, twoA);
  const reduced = rootsLatex(-b / k, s / k, m, twoA / k);
  steps.push({
    tex: k > 1
      ? `\\begin{aligned} ${v}_{1,2} &= ${unreduced} \\\\ &= ${reduced} \\end{aligned}`
      : `${v}_{1,2} = ${unreduced}`,
    note: k > 1 ? `Surat va maxrajni ${k} ga qisqartiramiz.` : 'Ildizlarni yozamiz.',
  });

  const sq = Math.sqrt(D);
  const r1 = (-b + sq) / twoA;
  const r2 = (-b - sq) / twoA;
  return {
    ...base,
    steps,
    answerTex: `${v}_{1,2} = ${reduced}`,
    extra: `Taxminan: ${v}₁ ≈ ${approx(r1)}, ${v}₂ ≈ ${approx(r2)}`,
  };
}
