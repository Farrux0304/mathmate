import { Exact, answer, chain, finish, fx, given, sq } from '../helpers';
import type { ShapeDef } from '../types';

export const square: ShapeDef = {
  id: 'square',
  name: 'Kvadrat',
  modes: [
    {
      id: 'side',
      label: 'Tomon bo‘yicha',
      fields: [{ key: 'a', label: 'a — tomon', placeholder: '5' }],
      compute: (v) => {
        const a = v.a!;
        const S = Exact.of(a.value.mul(a.value));
        const P = Exact.of(a.value.mul(4));
        const d = Exact.of(a.value, 2);
        return finish(
          'Kvadrat',
          given([['a', a]]),
          [
            { tex: 'S = a^2', note: 'Kvadrat yuzi tomonining kvadratiga teng.' },
            { tex: chain('S', sq(a), S.toLatex()), note: `a = ${a.raw} ni qo‘yib hisoblaymiz.` },
            { tex: 'P = 4a', note: 'Perimetr — to‘rtta teng tomon yig‘indisi.' },
            { tex: chain('P', `4 \\cdot ${a.tex}`, fx(a.value.mul(4))), note: 'Qiymatni qo‘yamiz.' },
            { tex: 'd = a\\sqrt{2}', note: 'Diagonal: Pifagor teoremasidan d² = a² + a² = 2a².' },
            { tex: chain('d', `${a.tex}\\sqrt{2}`, d.toLatex()), note: 'Qiymatni qo‘yamiz.' },
          ],
          [answer('Yuza', 'S', S), answer('Perimetr', 'P', P), answer('Diagonal', 'd', d)],
        );
      },
    },
  ],
  diagram: ({ nums, text }) => {
    const a = nums.a ?? 1;
    return {
      polygon: [
        { x: 0, y: 0 },
        { x: a, y: 0 },
        { x: a, y: a },
        { x: 0, y: a },
      ],
      labels: [
        { a: { x: 0, y: 0 }, b: { x: a, y: 0 }, text: text.a },
        { a: { x: a, y: 0 }, b: { x: a, y: a }, text: text.a },
      ],
      rightAngles: [{ at: { x: 0, y: 0 }, t1: { x: a, y: 0 }, t2: { x: 0, y: a } }],
    };
  },
};
