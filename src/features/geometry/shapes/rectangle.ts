import { Exact, answer, chain, finish, fx, given, sq, sqrtNote } from '../helpers';
import type { ShapeDef } from '../types';

export const rectangle: ShapeDef = {
  id: 'rectangle',
  name: 'To‘g‘ri to‘rtburchak',
  modes: [
    {
      id: 'sides',
      label: 'Tomonlar bo‘yicha',
      fields: [
        { key: 'a', label: 'a — uzunlik', placeholder: '6' },
        { key: 'b', label: 'b — eni', placeholder: '4' },
      ],
      compute: (v) => {
        const a = v.a!;
        const b = v.b!;
        const S = Exact.of(a.value.mul(b.value));
        const sum = a.value.add(b.value);
        const P = Exact.of(sum.mul(2));
        const a2 = a.value.mul(a.value);
        const b2 = b.value.mul(b.value);
        const d2 = a2.add(b2);
        const d = Exact.sqrt(d2);
        return finish(
          'To‘g‘ri to‘rtburchak',
          given([
            ['a', a],
            ['b', b],
          ]),
          [
            { tex: 'S = a \\cdot b', note: 'Yuza uzunlik va enining ko‘paytmasiga teng.' },
            { tex: chain('S', `${a.tex} \\cdot ${b.tex}`, S.toLatex()), note: 'Qiymatlarni qo‘yamiz.' },
            { tex: 'P = 2(a + b)', note: 'Perimetr — barcha tomonlar yig‘indisi: a + b + a + b.' },
            {
              tex: chain('P', `2(${a.tex} + ${b.tex})`, `2 \\cdot ${fx(sum)}`, P.toLatex()),
              note: 'Avval qavs ichini, keyin ko‘paytmani hisoblaymiz.',
            },
            { tex: 'd = \\sqrt{a^2 + b^2}', note: 'Diagonal — Pifagor teoremasi bo‘yicha.' },
            {
              tex: chain('d', `\\sqrt{${sq(a)} + ${sq(b)}}`, `\\sqrt{${fx(a2)} + ${fx(b2)}}`, `\\sqrt{${fx(d2)}}`, d.toLatex()),
              note: `Qiymatlarni qo‘yamiz. ${sqrtNote(d2)}`,
            },
          ],
          [answer('Yuza', 'S', S), answer('Perimetr', 'P', P), answer('Diagonal', 'd', d)],
        );
      },
    },
  ],
  diagram: ({ nums, text }) => {
    const a = nums.a ?? 1.6;
    const b = nums.b ?? 1;
    return {
      polygon: [
        { x: 0, y: 0 },
        { x: a, y: 0 },
        { x: a, y: b },
        { x: 0, y: b },
      ],
      segments: [{ a: { x: 0, y: 0 }, b: { x: a, y: b }, dashed: true }],
      labels: [
        { a: { x: 0, y: 0 }, b: { x: a, y: 0 }, text: text.a },
        { a: { x: a, y: 0 }, b: { x: a, y: b }, text: text.b },
      ],
      rightAngles: [{ at: { x: 0, y: 0 }, t1: { x: a, y: 0 }, t2: { x: 0, y: b } }],
    };
  },
};
