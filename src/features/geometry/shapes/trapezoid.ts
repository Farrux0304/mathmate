import { Exact, answer, chain, finish, fx, given } from '../helpers';
import { GeometryError, type ShapeDef, type Step } from '../types';

/**
 * Yon tomonlar c, d va balandlik h bilan trapetsiya yasash mumkinmi?
 * Yuqori asosning chap uchi x1 = ±√(c² − h²), o'ng yon tomon esa (a − b − x1)² + h² = d² ni qanoatlantirishi kerak.
 * Mos x1 ni qaytaradi (kiritilgan sonlar yaxlitlangan bo'lishi mumkinligi uchun kichik xatolikka ruxsat bor).
 */
export function trapezoidOffset(a: number, b: number, h: number, c: number, d: number): number | null {
  if (h > c || h > d) return null;
  const pc = Math.sqrt(c * c - h * h);
  const pd = Math.sqrt(d * d - h * h);
  const tol = 0.005 * Math.max(a, b, c, d);
  for (const s1 of [1, -1]) {
    for (const s2 of [1, -1]) {
      if (Math.abs(a - b - s1 * pc - s2 * pd) <= tol) return s1 * pc;
    }
  }
  return null;
}

export const trapezoid: ShapeDef = {
  id: 'trapezoid',
  name: 'Trapetsiya',
  modes: [
    {
      id: 'main',
      label: 'Asoslar va balandlik',
      fields: [
        { key: 'a', label: 'a — pastki asos', placeholder: '10' },
        { key: 'b', label: 'b — yuqori asos', placeholder: '4' },
        { key: 'h', label: 'h — balandlik', placeholder: '4' },
        { key: 'c', label: 'c — chap yon tomon', placeholder: '5', optional: true },
        { key: 'd', label: 'd — o‘ng yon tomon', placeholder: '5', optional: true },
      ],
      compute: (v) => {
        const a = v.a!;
        const b = v.b!;
        const h = v.h!;
        const { c, d } = v;
        if ((c && !d) || (!c && d)) {
          throw new GeometryError('Ikkala yon tomonni (c va d) kiriting yoki ikkalasini ham bo‘sh qoldiring.');
        }
        if (c && d) {
          if (h.value.toNumber() > c.value.toNumber() || h.value.toNumber() > d.value.toNumber()) {
            throw new GeometryError('Balandlik (h) yon tomonlardan katta bo‘la olmaydi.');
          }
          const ok = trapezoidOffset(
            a.value.toNumber(),
            b.value.toNumber(),
            h.value.toNumber(),
            c.value.toNumber(),
            d.value.toNumber(),
          );
          if (ok === null) {
            throw new GeometryError(
              'Bunday o‘lchamli trapetsiya mavjud emas: yon tomonlar asoslar va balandlikka mos kelmayapti. ' +
                'Yon tomonlarni tekshiring yoki bo‘sh qoldiring.',
            );
          }
        }

        const sum = a.value.add(b.value);
        const S = Exact.of(sum.div(2).mul(h.value));
        const steps: Step[] = [
          { tex: 'S = \\frac{a + b}{2} \\cdot h', note: 'Trapetsiya yuzi — asoslar yig‘indisining yarmi (o‘rta chiziq) balandlikka ko‘paytiriladi.' },
          {
            tex: chain('S', `\\frac{${a.tex} + ${b.tex}}{2} \\cdot ${h.tex}`, `\\frac{${fx(sum)}}{2} \\cdot ${h.tex}`, S.toLatex()),
            note: 'Qiymatlarni qo‘yib hisoblaymiz.',
          },
        ];
        const answers = [answer('Yuza', 'S', S)];
        const notes: string[] = [];

        if (c && d) {
          const P = Exact.of(sum.add(c.value).add(d.value));
          steps.push(
            { tex: 'P = a + b + c + d', note: 'Perimetr — to‘rtta tomon yig‘indisi.' },
            { tex: chain('P', `${a.tex} + ${b.tex} + ${c.tex} + ${d.tex}`, P.toLatex()), note: 'Qiymatlarni qo‘yamiz.' },
          );
          answers.push(answer('Perimetr', 'P', P));
        } else {
          notes.push('Perimetrni topish uchun yon tomonlarni (c va d) ham kiriting.');
        }

        return finish(
          'Trapetsiya',
          given([
            ['a', a],
            ['b', b],
            ['h', h],
            ['c', c],
            ['d', d],
          ]),
          steps,
          answers,
          { notes },
        );
      },
    },
  ],
  diagram: ({ nums, text }) => {
    let a = nums.a ?? 5;
    let b = nums.b ?? 3;
    let h = nums.h ?? 2;
    if (b > a * 4 || a > b * 8) {
      a = 5;
      b = 3;
    }
    if (h > Math.max(a, b) * 3) h = Math.max(a, b) * 0.6;
    let x1 = (a - b) / 2;
    if (nums.c !== undefined && nums.d !== undefined) {
      const fit = trapezoidOffset(a, b, h, nums.c, nums.d);
      if (fit !== null) x1 = fit;
    }
    const D = { x: x1, y: h };
    const C = { x: x1 + b, y: h };
    const mid = Math.min(Math.max(x1 + b / 2, 0), a);
    const top = { x: mid, y: h };
    const foot = { x: mid, y: 0 };
    return {
      polygon: [{ x: 0, y: 0 }, { x: a, y: 0 }, C, D],
      segments: [{ a: top, b: foot, dashed: true }],
      labels: [
        { a: { x: 0, y: 0 }, b: { x: a, y: 0 }, text: text.a },
        { a: D, b: C, text: text.b },
        { a: { x: 0, y: 0 }, b: D, text: text.c },
        { a: { x: a, y: 0 }, b: C, text: text.d },
        { a: foot, b: top, text: text.h, place: 'right' },
      ],
    };
  },
};
