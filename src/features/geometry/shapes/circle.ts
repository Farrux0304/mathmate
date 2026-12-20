import { Exact, answer, chain, finish, fx, given, sq } from '../helpers';
import type { Num, ShapeDef, Step } from '../types';

function circleSolution(r: Num['value'], rTex: string, sqTex: string, pre: Step[], problemTex: string) {
  const r2 = r.mul(r);
  const S = Exact.of(r2, 1, 1);
  const C = Exact.of(r.mul(2), 1, 1);
  return finish(
    'Doira',
    problemTex,
    [
      ...pre,
      { tex: 'S = \\pi r^2', note: 'Doira yuzi: π soni radius kvadratiga ko‘paytiriladi.' },
      { tex: chain('S', `\\pi \\cdot ${sqTex}`, S.toLatex()), note: 'Radiusni qo‘yamiz. Aniq javob π bilan qoldiriladi.' },
      { tex: 'C = 2\\pi r', note: 'Aylana uzunligi (doira perimetri).' },
      { tex: chain('C', `2\\pi \\cdot ${rTex}`, C.toLatex()), note: 'Radiusni qo‘yamiz.' },
    ],
    [answer('Yuza', 'S', S), answer('Aylana uzunligi', 'C', C)],
    { notes: ['π ≈ 3,14159 — taxminiy qiymat shu bilan hisoblangan.'] },
  );
}

export const circle: ShapeDef = {
  id: 'circle',
  name: 'Doira',
  modes: [
    {
      id: 'r',
      label: 'Radius',
      fields: [{ key: 'r', label: 'r — radius', placeholder: '5' }],
      compute: (v) => {
        const r = v.r!;
        return circleSolution(r.value, r.tex, sq(r), [], given([['r', r]]));
      },
    },
    {
      id: 'd',
      label: 'Diametr',
      fields: [{ key: 'd', label: 'd — diametr', placeholder: '10' }],
      compute: (v) => {
        const d = v.d!;
        const r = d.value.div(2);
        const rTex = fx(r);
        const sqTex = rTex.includes('\\frac') ? `\\left(${rTex}\\right)^2` : `${rTex}^2`;
        return circleSolution(
          r,
          rTex,
          sqTex,
          [{ tex: chain('r', '\\frac{d}{2}', `\\frac{${d.tex}}{2}`, rTex), note: 'Radius diametrning yarmiga teng.' }],
          given([['d', d]]),
        );
      },
    },
  ],
  diagram: ({ nums, text, mode }) => {
    const c = { x: 0, y: 0 };
    if (mode === 'd') {
      const r = (nums.d ?? 2) / 2;
      return {
        circle: { c, r },
        dots: [c],
        segments: [{ a: { x: -r, y: 0 }, b: { x: r, y: 0 } }],
        labels: [{ a: { x: -r, y: 0 }, b: { x: r, y: 0 }, text: text.d, place: 'above' }],
      };
    }
    const r = nums.r ?? 1;
    return {
      circle: { c, r },
      dots: [c],
      segments: [{ a: c, b: { x: r, y: 0 } }],
      labels: [{ a: c, b: { x: r, y: 0 }, text: text.r, place: 'above' }],
    };
  },
};
