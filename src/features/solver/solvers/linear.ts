import { Fraction } from '../../../utils/fraction';
import { approx } from '../../../utils/format';
import { toLatex, type ParsedEquation } from '../parser';
import type { Solution, Step } from '../types';
import { termsLatex, type Term } from './common';

/** a ÷ b ni LaTeX'da yozish (butun sonlar bo'lsa kasr chizig'i bilan) */
function divisionLatex(c: Fraction, a: Fraction): string {
  if (c.isInteger() && a.isInteger()) {
    const sign = c.isNegative() !== a.isNegative() ? '-' : '';
    return `${sign}\\frac{${Math.abs(c.n)}}{${Math.abs(a.n)}}`;
  }
  return `${c.toLatexParen()} : ${a.toLatexParen()}`;
}

/** Chiziqli tenglama (ax + b = c va shunga keltiriladiganlar) */
export function solveLinear(eq: ParsedEquation): Solution {
  const v = eq.variable;
  const L = eq.leftPoly;
  const R = eq.rightPoly;
  const steps: Step[] = [];

  steps.push({ tex: eq.tex, note: 'Berilgan tenglama.' });

  const simplifiedTex = `${L.toLatex(v)} = ${R.toLatex(v)}`;
  if (toLatex(eq.left) !== L.toLatex(v) || toLatex(eq.right) !== R.toLatex(v)) {
    steps.push({
      tex: simplifiedTex,
      note: 'Qavslarni ochamiz va har bir tomonda o‘xshash hadlarni ixchamlaymiz.',
    });
  }

  const a1 = L.coef(1);
  const b1 = L.coef(0);
  const a2 = R.coef(1);
  const b2 = R.coef(0);

  // Hadlarni ko'chirish: o'zgaruvchili — chapga, sonlar — o'ngga
  const needsMove = !a2.isZero() || !b1.isZero();
  if (needsMove) {
    const leftTerms: Term[] = [
      { coef: a1, power: 1 },
      { coef: a2.neg(), power: 1 },
    ];
    const rightTerms: Term[] = [
      { coef: b2, power: 0 },
      { coef: b1.neg(), power: 0 },
    ];
    steps.push({
      tex: `${termsLatex(leftTerms, v)} = ${termsLatex(rightTerms, v)}`,
      note: `${v} qatnashgan hadlarni chap tomonga, sonlarni o‘ng tomonga o‘tkazamiz. Tenglikning boshqa tomoniga o‘tgan had ishorasini o‘zgartiradi.`,
    });
  }

  const a = a1.sub(a2);
  const c = b2.sub(b1);
  const twoLeft = !a1.isZero() && !a2.isZero();
  const twoRight = !b2.isZero() && !b1.isZero();
  if (twoLeft || twoRight) {
    steps.push({
      tex: `${termsLatex([{ coef: a, power: 1 }], v)} = ${c.toLatex()}`,
      note: 'O‘xshash hadlarni qo‘shamiz (hisoblaymiz).',
    });
  }

  // Maxsus holatlar: a = 0
  if (a.isZero()) {
    if (c.isZero()) {
      steps.push({
        tex: '0 = 0',
        note: `${v} qisqarib ketdi va to‘g‘ri tenglik qoldi. Demak, ${v} ning istalgan qiymati yechim bo‘ladi.`,
      });
      return {
        kind: 'linear',
        title: 'Chiziqli tenglama',
        problemTex: eq.tex,
        steps,
        answerTex: `${v} \\in \\mathbb{R}`,
        extra: 'Cheksiz ko‘p yechim.',
      };
    }
    steps.push({
      tex: `0 = ${c.toLatex()}`,
      note: `${v} qisqarib ketdi va noto‘g‘ri tenglik qoldi. Demak, tenglama yechimga ega emas.`,
    });
    return {
      kind: 'linear',
      title: 'Chiziqli tenglama',
      problemTex: eq.tex,
      steps,
      answerTex: '\\varnothing',
      extra: 'Yechim yo‘q.',
    };
  }

  const x = c.div(a);

  if (!a.isOne()) {
    if (a.equals(-1)) {
      steps.push({
        tex: `${v} = ${x.toLatex()}`,
        note: 'Ikkala tomonni −1 ga ko‘paytiramiz (ishoralarni almashtiramiz).',
      });
    } else {
      const divTex = divisionLatex(c, a);
      steps.push({
        tex: `${v} = ${divTex}`,
        note: `Ikkala tomonni ${v} oldidagi koeffitsiyentga, ya’ni ${a.toString()} ga bo‘lamiz.`,
      });
      if (divTex !== x.toLatex()) {
        steps.push({
          tex: `${v} = ${x.toLatex()}`,
          note: x.isInteger() ? 'Bo‘lishni bajaramiz.' : 'Kasrni qisqartiramiz.',
        });
      }
    }
  }

  // Tekshiruv: topilgan qiymatni dastlabki tenglamaga qo'yamiz
  const lv = L.evaluate(x);
  const rv = R.evaluate(x);
  steps.push({
    tex: `${lv.toLatex()} = ${rv.toLatex()} \\;\\checkmark`,
    note: `Tekshiruv: ${v} = ${x.toString()} ni tenglamaga qo‘ysak, ikkala tomon teng chiqadi.`,
  });

  return {
    kind: 'linear',
    title: 'Chiziqli tenglama',
    problemTex: eq.tex,
    steps,
    answerTex: `${v} = ${x.toLatex()}`,
    extra: x.isInteger() ? undefined : `Taxminan: ${v} ≈ ${approx(x.toNumber())}`,
  };
}
