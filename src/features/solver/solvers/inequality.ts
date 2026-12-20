import { Fraction, gcd, lcm } from '../../../utils/fraction';
import { collectVars, normalizeInput, parseExpression, toLatex, toPoly, type Node } from '../parser';
import type { Poly } from '../polynomial';
import { SolveError, type Bound, type FigurePoint, type Interval, type Solution, type Step } from '../types';
import { squareSplit, termsLatex } from './common';
import { Surd } from './surd';

/** Tengsizlik belgisi */
export type Op = '>' | '<' | '>=' | '<=';

const OP_TEX: Record<Op, string> = { '>': '>', '<': '<', '>=': '\\geq', '<=': '\\leq' };
const OP_PLAIN: Record<Op, string> = { '>': '>', '<': '<', '>=': '≥', '<=': '≤' };
const FLIP: Record<Op, Op> = { '>': '<', '<': '>', '>=': '<=', '<=': '>=' };

const isStrict = (op: Op) => op === '>' || op === '<';

/** Ishorasi `sign` (−1, 0, 1) bo'lgan qiymat «ifoda op 0» ni qanoatlantiradimi */
function holds(op: Op, sign: number): boolean {
  switch (op) {
    case '>':
      return sign > 0;
    case '<':
      return sign < 0;
    case '>=':
      return sign >= 0;
    case '<=':
      return sign <= 0;
  }
}

const paren = (n: number) => (n < 0 ? `(${n})` : `${n}`);

/** Matnda tengsizlik belgisi bormi (Avto rejim uchun) */
export function looksLikeInequality(text: string): boolean {
  return /[<>≤≥⩽⩾]/.test(text);
}

export interface ParsedInequality {
  left: Node;
  right: Node;
  op: Op;
  variable: string;
  leftPoly: Poly;
  rightPoly: Poly;
  tex: string;
}

/** "x^2 - 5x + 6 > 0" ko'rinishidagi tengsizlikni tahlil qiladi */
export function parseInequality(src: string): ParsedInequality {
  const text = normalizeInput(
    src
      .replace(/[≥⩾]/g, '>=')
      .replace(/[≤⩽]/g, '<=')
      .replace(/=>/g, '>=')
      .replace(/=</g, '<='),
  );

  const signs = text.match(/>=|<=|>|</g) ?? [];
  if (signs.length === 0) {
    throw new SolveError('Tengsizlik belgisi topilmadi. >, <, ≥ yoki ≤ belgisidan foydalaning. Masalan: x^2 − 4 > 0');
  }
  if (signs.length > 1) {
    throw new SolveError(
      'Tengsizlikda faqat bitta belgi (>, <, ≥ yoki ≤) bo‘lishi kerak. Qo‘sh tengsizliklar (masalan, 1 < x < 3) hozircha yechilmaydi.',
    );
  }

  const op = signs[0] as Op;
  const idx = text.indexOf(op);
  const leftSrc = text.slice(0, idx);
  const rightSrc = text.slice(idx + op.length);

  if (leftSrc.includes('=') || rightSrc.includes('=')) {
    throw new SolveError('Tengsizlikda “=” belgisi alohida kelmasligi kerak. “≥” uchun >= , “≤” uchun <= yozing.');
  }
  if (!leftSrc.trim() || !rightSrc.trim()) {
    throw new SolveError('Tengsizlik belgisining ikki tomonida ham ifoda bo‘lishi kerak.');
  }

  const left = parseExpression(leftSrc);
  const right = parseExpression(rightSrc);
  const vars = collectVars(left, collectVars(right));
  if (vars.size > 1) {
    throw new SolveError(
      `Tengsizlikda faqat bitta o‘zgaruvchi bo‘lishi kerak (topildi: ${[...vars].join(', ')}). Masalan, faqat x dan foydalaning.`,
    );
  }
  if (vars.size === 0) {
    throw new SolveError('Tengsizlikda o‘zgaruvchi (masalan, x) qatnashishi kerak.');
  }

  return {
    left,
    right,
    op,
    variable: [...vars][0],
    leftPoly: toPoly(left),
    rightPoly: toPoly(right),
    tex: `${toLatex(left)} ${OP_TEX[op]} ${toLatex(right)}`,
  };
}

/* ———————————— Javobni yig'ish ———————————— */

function boundOf(x: Surd, closed: boolean): Bound {
  return { approx: x.toNumber(), plain: x.toPlain(), tex: x.toLatex(), closed };
}

/**
 * Nuqtalar (o'sish tartibida) va oraliqlar ishoralaridan yechimlar to'plamini yig'adi.
 * Bo'laklar tartibi: oraliq₀, nuqta₀, oraliq₁, nuqta₁, …, oraliqₙ — ketma-ket kiruvchilar birlashtiriladi.
 */
function buildSet(points: Surd[], signs: number[], op: Op): Interval[] {
  const pointIn = holds(op, 0);
  type Piece = { kind: 'region' | 'point'; i: number; inSet: boolean };
  const pieces: Piece[] = [];
  signs.forEach((s, i) => {
    pieces.push({ kind: 'region', i, inSet: holds(op, s) });
    if (i < points.length) pieces.push({ kind: 'point', i, inSet: pointIn });
  });

  const out: Interval[] = [];
  let start: Piece | null = null;
  let prev: Piece | null = null;
  const close = (first: Piece, last: Piece) => {
    const from =
      first.kind === 'point'
        ? boundOf(points[first.i], true)
        : first.i === 0
          ? null
          : boundOf(points[first.i - 1], false);
    const to =
      last.kind === 'point'
        ? boundOf(points[last.i], true)
        : last.i === points.length
          ? null
          : boundOf(points[last.i], false);
    out.push({ from, to });
  };
  for (const p of pieces) {
    if (p.inSet && !start) start = p;
    if (!p.inSet && start && prev) {
      close(start, prev);
      start = null;
    }
    prev = p;
  }
  if (start && prev) close(start, prev);
  return out;
}

/** Javob oddiy matnda: (−∞; 2) ∪ (3; +∞), [−1; 5], x = 3, x ≠ 3, barcha haqiqiy sonlar, yechim yo'q */
export function formatSetPlain(set: Interval[], v: string): string {
  if (set.length === 0) return 'yechim yo\'q';
  const [first, second] = set;
  if (set.length === 1 && !first.from && !first.to) return 'barcha haqiqiy sonlar';
  if (set.length === 1 && first.from && first.to && first.from.plain === first.to.plain) return `${v} = ${first.from.plain}`;
  if (set.length === 2 && !first.from && !second.to && first.to && second.from && first.to.plain === second.from.plain) {
    return `${v} ≠ ${first.to.plain}`;
  }
  return set
    .map((iv) => {
      const a = iv.from ? `${iv.from.closed ? '[' : '('}${iv.from.plain}` : '(−∞';
      const b = iv.to ? `${iv.to.plain}${iv.to.closed ? ']' : ')'}` : '+∞)';
      return `${a}; ${b}`;
    })
    .join(' ∪ ');
}

/** Javob LaTeX'da */
function formatSetTex(set: Interval[], v: string): string {
  if (set.length === 0) return '\\text{yechim yo‘q} \\;\\; (\\varnothing)';
  const [first, second] = set;
  if (set.length === 1 && !first.from && !first.to) return `${v} \\in \\mathbb{R} \\;\\; \\text{(barcha haqiqiy sonlar)}`;
  if (set.length === 1 && first.from && first.to && first.from.plain === first.to.plain) return `${v} = ${first.from.tex}`;
  if (set.length === 2 && !first.from && !second.to && first.to && second.from && first.to.plain === second.from.plain) {
    return `${v} \\neq ${first.to.tex}`;
  }
  const parts = set.map((iv) => {
    const a = iv.from ? `${iv.from.closed ? '[' : '('}${iv.from.tex}` : '(-\\infty';
    const b = iv.to ? `${iv.to.tex}${iv.to.closed ? ']' : ')'}` : '+\\infty)';
    return `${a};\\; ${b}`;
  });
  return `${v} \\in ${parts.join(' \\cup ')}`;
}

function figurePoints(points: Surd[], op: Op): FigurePoint[] {
  return points.map((p) => ({ value: p.toNumber(), label: p.toPlain(), closed: !isStrict(op) }));
}

function finish(
  title: string,
  problemTex: string,
  steps: Step[],
  set: Interval[],
  v: string,
): Solution {
  const answerText = formatSetPlain(set, v);
  return {
    kind: 'inequality',
    title,
    problemTex,
    steps,
    answerTex: formatSetTex(set, v),
    answerText,
    set,
  };
}

/* ———————————— Yechuvchilar ———————————— */

/** Chiziqli yoki kvadrat tengsizlikni yechadi */
export function solveInequality(input: string): Solution {
  const ineq = parseInequality(input);
  const P = ineq.leftPoly.sub(ineq.rightPoly);
  if (P.degree > 2) {
    throw new SolveError('Hozircha faqat chiziqli va kvadrat tengsizliklar yechiladi (daraja ≤ 2).');
  }
  if (P.degree === 2) return solveQuadraticInequality(ineq);
  if (P.degree === 1) return solveLinearInequality(ineq);
  return solveConstantInequality(ineq);
}

/** x qisqarib ketgan holat: 2x + 1 > 2x − 3 */
function solveConstantInequality(ineq: ParsedInequality): Solution {
  const v = ineq.variable;
  const k = ineq.leftPoly.sub(ineq.rightPoly).coef(0);
  const ok = holds(ineq.op, Math.sign(k.toNumber()));
  const steps: Step[] = [
    { tex: ineq.tex, note: 'Berilgan tengsizlik.' },
    {
      tex: `${k.toLatex()} ${OP_TEX[ineq.op]} 0`,
      note: ok
        ? `Hadlarni bir tomonga o‘tkazsak, ${v} qisqarib ketadi va to‘g‘ri sonli tengsizlik qoladi. Demak, ${v} ning istalgan qiymati yechim.`
        : `Hadlarni bir tomonga o‘tkazsak, ${v} qisqarib ketadi va noto‘g‘ri sonli tengsizlik qoladi. Demak, yechim yo‘q.`,
      figure: { type: 'numberLine', variable: v, points: [], signs: [k.isZero() ? '0' : k.isNegative() ? '-' : '+'], shaded: [ok] },
    },
  ];
  const set: Interval[] = ok ? [{ from: null, to: null }] : [];
  return finish('Chiziqli tengsizlik', ineq.tex, steps, set, v);
}

/** a ÷ b ni LaTeX'da yozish */
function divisionLatex(c: Fraction, a: Fraction): string {
  if (c.isInteger() && a.isInteger()) return `\\frac{${c.n}}{${a.n}}`;
  return `${c.toLatexParen()} : ${a.toLatexParen()}`;
}

/** Chiziqli tengsizlik: ax + b ∨ cx + d */
function solveLinearInequality(ineq: ParsedInequality): Solution {
  const v = ineq.variable;
  const L = ineq.leftPoly;
  const R = ineq.rightPoly;
  let op = ineq.op;
  const steps: Step[] = [{ tex: ineq.tex, note: 'Berilgan tengsizlik.' }];

  if (toLatex(ineq.left) !== L.toLatex(v) || toLatex(ineq.right) !== R.toLatex(v)) {
    steps.push({
      tex: `${L.toLatex(v)} ${OP_TEX[op]} ${R.toLatex(v)}`,
      note: 'Qavslarni ochamiz va har bir tomonda o‘xshash hadlarni ixchamlaymiz.',
    });
  }

  const a = L.coef(1).sub(R.coef(1));
  const c = R.coef(0).sub(L.coef(0));
  const axTex = termsLatex([{ coef: a, power: 1 }], v);

  if (!R.coef(1).isZero() || !L.coef(0).isZero()) {
    steps.push({
      tex: `${axTex} ${OP_TEX[op]} ${c.toLatex()}`,
      note: `${v} qatnashgan hadlarni chapga, sonlarni o‘ngga o‘tkazamiz va ixchamlaymiz. Boshqa tomonga o‘tgan had ishorasini o‘zgartiradi, tengsizlik belgisi esa o‘zgarmaydi.`,
    });
  }

  const x0 = c.div(a);
  if (!a.isOne()) {
    const before = op;
    let tex: string;
    let note: string;
    if (a.isNegative()) {
      op = FLIP[op];
      if (a.equals(-1)) {
        tex = `${v} ${OP_TEX[op]} ${x0.toLatex()}`;
        note = `Ikkala tomonni −1 ga ko‘paytiramiz. Manfiy songa ko‘paytirganda tengsizlik belgisi teskarisiga almashadi: «${OP_PLAIN[before]}» → «${OP_PLAIN[op]}».`;
      } else {
        const div = divisionLatex(c, a);
        tex = `${v} ${OP_TEX[op]} ${div}${div !== x0.toLatex() ? ` = ${x0.toLatex()}` : ''}`;
        note = `Ikkala tomonni ${v} oldidagi son — ${a.toString().replace('-', '−')} ga bo‘lamiz. Bu manfiy son, shuning uchun tengsizlik belgisi teskarisiga almashadi: «${OP_PLAIN[before]}» → «${OP_PLAIN[op]}».`;
      }
    } else {
      const div = divisionLatex(c, a);
      tex = `${v} ${OP_TEX[op]} ${div}${div !== x0.toLatex() ? ` = ${x0.toLatex()}` : ''}`;
      note = `Ikkala tomonni ${v} oldidagi son — ${a.toString()} ga bo‘lamiz. Musbat songa bo‘lganda tengsizlik belgisi o‘zgarmaydi.`;
    }
    steps.push({ tex, note });
  }

  // Endi tengsizlik: x op x0, ya'ni (x − x0) op 0
  const point = Surd.rational(x0);
  const signs = [-1, 1];
  const set = buildSet([point], signs, op);
  const towards = op === '>' || op === '>=' ? 'o‘ng' : 'chap';
  steps.push({
    tex: `${v} ${OP_TEX[op]} ${x0.toLatex()}`,
    note: `${x0.toString().replace('-', '−')} sonini son o‘qiga qo‘yamiz va undan ${towards} tomonni bo‘yaymiz. ${
      isStrict(op) ? 'Tengsizlik qat’iy — nuqtaning o‘zi kirmaydi (bo‘sh doira).' : 'Tengsizlik qat’iymas — nuqtaning o‘zi ham kiradi (to‘la doira).'
    }`,
    figure: {
      type: 'numberLine',
      variable: v,
      points: figurePoints([point], op),
      signs: ['-', '+'],
      shaded: signs.map((s) => holds(op, s)),
    },
  });

  return finish('Chiziqli tengsizlik', ineq.tex, steps, set, v);
}

/** Kvadrat tengsizlik: ax² + bx + c ∨ 0 */
function solveQuadraticInequality(ineq: ParsedInequality): Solution {
  const v = ineq.variable;
  let op = ineq.op;
  let P = ineq.leftPoly.sub(ineq.rightPoly);
  const steps: Step[] = [{ tex: ineq.tex, note: 'Berilgan tengsizlik.' }];

  // ① Standart ko'rinish: o'ng tomon 0
  const alreadyStandard = ineq.rightPoly.degree === -Infinity && toLatex(ineq.left) === P.toLatex(v);
  if (!alreadyStandard) {
    steps.push({
      tex: `${P.toLatex(v)} ${OP_TEX[op]} 0`,
      note: 'Barcha hadlarni chap tomonga o‘tkazib, o‘xshash hadlarni ixchamlaymiz — o‘ng tomonda 0 qoladi. O‘tgan had ishorasini o‘zgartiradi, tengsizlik belgisi esa o‘zgarmaydi.',
    });
  }

  // Parabola sxemasi uchun dastlabki ifoda (−1 ga ko'paytirishdan oldin)
  const originalTex = P.toLatex(v);
  const originalUp = !P.coef(2).isNegative();
  const originalOp = op;

  const denomLcm = P.coeffs.reduce((acc, k) => lcm(acc, k.d), 1);
  if (denomLcm > 1) {
    P = P.scale(new Fraction(denomLcm));
    steps.push({
      tex: `${P.toLatex(v)} ${OP_TEX[op]} 0`,
      note: `Kasrlardan qutulish uchun ikkala tomonni ${denomLcm} ga ko‘paytiramiz. Bu musbat son — tengsizlik belgisi o‘zgarmaydi.`,
    });
  }

  if (P.coef(2).isNegative()) {
    const before = op;
    P = P.neg();
    op = FLIP[op];
    steps.push({
      tex: `${P.toLatex(v)} ${OP_TEX[op]} 0`,
      note: `${v}² oldidagi son manfiy (a < 0). Qulaylik uchun ikkala tomonni −1 ga ko‘paytiramiz. Manfiy songa ko‘paytirganda tengsizlik belgisi teskarisiga almashadi: «${OP_PLAIN[before]}» → «${OP_PLAIN[op]}». Bu eng ko‘p unutiladigan qadam!`,
    });
  }

  const g = P.coeffs.reduce((acc, k) => gcd(acc, k.n), 0);
  if (g > 1) {
    P = P.scale(new Fraction(1, g));
    steps.push({
      tex: `${P.toLatex(v)} ${OP_TEX[op]} 0`,
      note: `Barcha koeffitsiyentlar ${g} ga bo‘linadi — ikkala tomonni ${g} ga bo‘lamiz. Musbat songa bo‘lganda belgi o‘zgarmaydi.`,
    });
  }

  const a = P.coef(2).n;
  const b = P.coef(1).n;
  const c = P.coef(0).n;
  const D = b * b - 4 * a * c;
  const twoA = 2 * a;

  // ② Tegishli tenglama ildizlari
  steps.push({
    tex: `${P.toLatex(v)} = 0 \\qquad a = ${a}, \\; b = ${b}, \\; c = ${c}`,
    note: 'Tegishli kvadrat tenglamani yozamiz va koeffitsiyentlarni aniqlaymiz.',
  });
  steps.push({
    tex: `\\begin{aligned} D &= b^2 - 4ac \\\\ &= ${paren(b)}^2 - 4 \\cdot ${paren(a)} \\cdot ${paren(c)} = ${D} \\end{aligned}`,
    note: 'Diskriminantni hisoblaymiz.',
  });

  let points: Surd[];
  let signs: number[];
  if (D > 0) {
    const x1 = Surd.of(new Fraction(-b, twoA), new Fraction(-1, twoA), D);
    const x2 = Surd.of(new Fraction(-b, twoA), new Fraction(1, twoA), D);
    const { s, m } = squareSplit(D);
    const sqrtLine = m === 1 ? `\\sqrt{${D}} = ${s}` : s > 1 ? `\\sqrt{${D}} = ${s}\\sqrt{${m}}` : '';
    steps.push({
      tex: `\\begin{aligned} ${v}_{1,2} &= \\frac{-b \\pm \\sqrt{D}}{2a} = \\frac{${-b} \\pm \\sqrt{${D}}}{${twoA}} ${sqrtLine ? `\\\\ ${sqrtLine.replace('=', '&=')}` : ''} \\\\ ${v}_1 &= ${x1.toLatex()}, \\quad ${v}_2 = ${x2.toLatex()} \\end{aligned}`,
      note: `D > 0 — tenglama ikkita har xil ildizga ega. Ildizlarni kichigidan boshlab belgilaymiz: ${v}₁ < ${v}₂.${
        m > 1 ? ' Ildizlar irratsional — ularni aniq (ildiz belgisi bilan) qoldiramiz.' : ''
      }`,
    });
    points = [x1, x2];
    signs = [1, -1, 1];
  } else if (D === 0) {
    const x0 = Surd.rational(new Fraction(-b, twoA));
    steps.push({
      tex: `${v}_0 = \\frac{-b}{2a} = \\frac{${-b}}{${twoA}} = ${x0.toLatex()}`,
      note: 'D = 0 — tenglama bitta (ikki karrali) ildizga ega. Ifoda bu nuqtada 0 ga teng, qolgan barcha nuqtalarda musbat.',
    });
    points = [x0];
    signs = [1, 1];
  } else {
    steps.push({
      tex: `D = ${D} < 0`,
      note: 'D < 0 — tenglama haqiqiy ildizga ega emas. a > 0 bo‘lgani uchun ifoda barcha x larda musbat.',
    });
    points = [];
    signs = [1];
  }

  const set = buildSet(points, signs, op);
  const shaded = signs.map((s) => holds(op, s));
  const figPoints = figurePoints(points, op);

  // ③ Son o'qi va ishora oraliqlari
  const signNote =
    points.length === 2
      ? `a > 0 bo‘lgani uchun ifoda ildizlardan tashqarida musbat (+), ildizlar orasida manfiy (−).`
      : points.length === 1
        ? `Ifoda ${v}₀ dan chapda ham, o‘ngda ham musbat (+), ${v}₀ ning o‘zida 0 ga teng.`
        : 'Ildiz yo‘q — butun son o‘qida ifoda musbat (+).';
  const need = holds(op, 1) ? 'musbat' : 'manfiy';
  const pointNote =
    points.length === 0
      ? ''
      : isStrict(op)
        ? ' Tengsizlik qat’iy — ildizlarning o‘zi kirmaydi (bo‘sh doira).'
        : ' Tengsizlik qat’iymas — ildizlarning o‘zi ham kiradi (to‘la doira).';
  steps.push({
    tex: `${P.toLatex(v)} ${OP_TEX[op]} 0`,
    note: `Ildizlarni son o‘qiga qo‘yamiz. ${signNote} Bizga ifoda ${need}${isStrict(op) ? '' : ' yoki 0'} bo‘lgan oraliqlar kerak — ular bo‘yalgan.${pointNote}`,
    figure: { type: 'numberLine', variable: v, points: figPoints, signs: signs.map((s) => (s > 0 ? '+' : '-')), shaded },
  });

  // ④ Parabola sxemasi (dastlabki ifoda bo'yicha)
  const flipped = !originalUp;
  const crossNote =
    points.length === 2
      ? `x o‘qini ${v} = ${points[0].toPlain()} va ${v} = ${points[1].toPlain()} nuqtalarda kesadi.`
      : points.length === 1
        ? `x o‘qiga ${v} = ${points[0].toPlain()} nuqtada urinadi.`
        : 'x o‘qini kesmaydi.';
  steps.push({
    tex: `y = ${originalTex}`,
    note: `Parabola shoxlari ${originalUp ? 'yuqoriga (a > 0)' : 'pastga (a < 0)'} qaragan va ${crossNote} Bizga parabola x o‘qidan ${
      holds(originalOp, 1) ? 'yuqorida' : 'pastda'
    }${isStrict(originalOp) ? '' : ' yoki o‘qda'} turgan ${v} lar kerak — ular x o‘qida bo‘yalgan.${
      flipped ? ' (−1 ga ko‘paytirgandan keyingi parabola teskari bo‘lsa ham, javob bir xil chiqadi.)' : ''
    }`,
    figure: { type: 'parabola', variable: v, up: originalUp, points: figPoints, shaded },
  });

  return finish('Kvadrat tengsizlik', ineq.tex, steps, set, v);
}
