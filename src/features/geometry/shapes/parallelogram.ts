import { Exact, answer, chain, finish, fx, given } from '../helpers';
import { GeometryError, type ShapeDef } from '../types';

export const parallelogram: ShapeDef = {
  id: 'parallelogram',
  name: 'Parallelogramm',
  modes: [
    {
      id: 'main',
      label: 'Asos, yon tomon, balandlik',
      fields: [
        { key: 'a', label: 'a — asos', placeholder: '8' },
        { key: 'b', label: 'b — yon tomon', placeholder: '5' },
        { key: 'h', label: 'h — balandlik', placeholder: '4' },
      ],
      compute: (v) => {
        const a = v.a!;
        const b = v.b!;
        const h = v.h!;
        if (h.value.sub(b.value).toNumber() > 0) {
          throw new GeometryError(
            'Balandlik (h) yon tomondan (b) katta bo‘la olmaydi: balandlik — perpendikulyar, u eng qisqa masofa.',
          );
        }
        const S = Exact.of(a.value.mul(h.value));
        const sum = a.value.add(b.value);
        const P = Exact.of(sum.mul(2));
        return finish(
          'Parallelogramm',
          given([
            ['a', a],
            ['b', b],
            ['h', h],
          ]),
          [
            { tex: 'S = a \\cdot h', note: 'Yuza — asos va unga tushirilgan balandlik ko‘paytmasi.' },
            { tex: chain('S', `${a.tex} \\cdot ${h.tex}`, S.toLatex()), note: 'Qiymatlarni qo‘yamiz.' },
            { tex: 'P = 2(a + b)', note: 'Qarama-qarshi tomonlar teng, shuning uchun perimetr 2(a + b).' },
            { tex: chain('P', `2(${a.tex} + ${b.tex})`, `2 \\cdot ${fx(sum)}`, P.toLatex()), note: 'Qiymatlarni qo‘yamiz.' },
          ],
          [answer('Yuza', 'S', S), answer('Perimetr', 'P', P)],
        );
      },
    },
  ],
  diagram: ({ nums, text }) => {
    let a = nums.a ?? 4;
    let b = nums.b ?? 2.3;
    let h = nums.h ?? 2;
    if (h > b) {
      a = 4;
      b = 2.3;
      h = 2;
    }
    const off = Math.sqrt(b * b - h * h);
    const D = { x: off, y: h };
    const foot = { x: off, y: 0 };
    return {
      polygon: [{ x: 0, y: 0 }, { x: a, y: 0 }, { x: a + off, y: h }, D],
      segments: [{ a: D, b: foot, dashed: true }],
      labels: [
        { a: { x: 0, y: 0 }, b: { x: a, y: 0 }, text: text.a },
        { a: { x: 0, y: 0 }, b: D, text: text.b },
        { a: foot, b: D, text: text.h, place: 'right' },
      ],
      rightAngles: off > 1e-9 ? [{ at: foot, t1: { x: a, y: 0 }, t2: D }] : [],
    };
  },
};
