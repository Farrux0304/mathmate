import { Exact, answer, chain, finish, fmt, fx, given, sqrtNote } from '../helpers';
import { GeometryError, type DiagramSpec, type Num, type ShapeDef } from '../types';

/** Uchburchak tengsizligi: x + y > z */
function checkSide(x: Num, y: Num, z: Num, nx: string, ny: string, nz: string) {
  const sum = x.value.add(y.value);
  if (sum.sub(z.value).isNegative() || sum.equals(z.value)) {
    throw new GeometryError(
      `Bunday uchburchak mavjud emas: ${nx} + ${ny} = ${fmt(sum)}, bu ${nz} = ${z.raw} dan katta emas. ` +
        'Uchburchakda istalgan ikki tomon yig‘indisi uchinchi tomondan katta bo‘lishi kerak.',
    );
  }
  return `${x.tex} + ${y.tex} = ${fx(sum)} > ${z.tex}`;
}

export const triangle: ShapeDef = {
  id: 'triangle',
  name: 'Uchburchak',
  modes: [
    {
      id: 'sides',
      label: '3 tomon',
      fields: [
        { key: 'a', label: 'a — tomon', placeholder: '5' },
        { key: 'b', label: 'b — tomon', placeholder: '6' },
        { key: 'c', label: 'c — tomon', placeholder: '7' },
      ],
      compute: (v) => {
        const a = v.a!;
        const b = v.b!;
        const c = v.c!;
        const checks = [checkSide(a, b, c, 'a', 'b', 'c'), checkSide(a, c, b, 'a', 'c', 'b'), checkSide(b, c, a, 'b', 'c', 'a')];

        const P = a.value.add(b.value).add(c.value);
        const p = P.div(2);
        const pa = p.sub(a.value);
        const pb = p.sub(b.value);
        const pc = p.sub(c.value);
        const prod = p.mul(pa).mul(pb).mul(pc);
        const S = Exact.sqrt(prod);

        return finish(
          'Uchburchak (3 tomon)',
          given([
            ['a', a],
            ['b', b],
            ['c', c],
          ]),
          [
            {
              tex: `\\begin{aligned} ${checks.join(' \\;\\checkmark \\\\ ')} \\;\\checkmark \\end{aligned}`,
              note: 'Uchburchak mavjudligini tekshiramiz: har ikki tomon yig‘indisi uchinchisidan katta bo‘lishi kerak. Shart bajarildi.',
            },
            { tex: 'P = a + b + c', note: 'Perimetr — uchta tomon yig‘indisi.' },
            { tex: chain('P', `${a.tex} + ${b.tex} + ${c.tex}`, fx(P)), note: 'Qiymatlarni qo‘yamiz.' },
            { tex: chain('p', '\\frac{P}{2}', `\\frac{${fx(P)}}{2}`, fx(p)), note: 'Yarim perimetrni topamiz (Geron formulasi uchun kerak).' },
            { tex: 'S = \\sqrt{p(p-a)(p-b)(p-c)}', note: 'Geron formulasi: uchta tomon ma’lum bo‘lsa, yuza shu formula bilan topiladi.' },
            {
              tex: chain(
                'S',
                `\\sqrt{${fx(p)} \\cdot (${fx(p)} - ${a.tex}) \\cdot (${fx(p)} - ${b.tex}) \\cdot (${fx(p)} - ${c.tex})}`,
                `\\sqrt{${fx(p)} \\cdot ${fx(pa)} \\cdot ${fx(pb)} \\cdot ${fx(pc)}}`,
                `\\sqrt{${fx(prod)}}`,
              ),
              note: 'Qiymatlarni qo‘yamiz va ildiz ostini hisoblaymiz.',
            },
            { tex: chain(`\\sqrt{${fx(prod)}}`, S.toLatex()), note: sqrtNote(prod) },
          ],
          [answer('Yuza', 'S', S), answer('Perimetr', 'P', Exact.of(P))],
        );
      },
    },
    {
      id: 'base',
      label: 'Asos va balandlik',
      fields: [
        { key: 'a', label: 'a — asos', placeholder: '8' },
        { key: 'h', label: 'h — balandlik', placeholder: '5' },
      ],
      compute: (v) => {
        const a = v.a!;
        const h = v.h!;
        const prod = a.value.mul(h.value);
        const S = Exact.of(prod.div(2));
        return finish(
          'Uchburchak (asos va balandlik)',
          given([
            ['a', a],
            ['h', h],
          ]),
          [
            { tex: 'S = \\frac{1}{2} a h', note: 'Yuza — asos va unga tushirilgan balandlik ko‘paytmasining yarmi.' },
            {
              tex: chain('S', `\\frac{1}{2} \\cdot ${a.tex} \\cdot ${h.tex}`, `\\frac{${fx(prod)}}{2}`, S.toLatex()),
              note: 'Qiymatlarni qo‘yib hisoblaymiz.',
            },
          ],
          [answer('Yuza', 'S', S)],
          { notes: ['Perimetrni topish uchun uchala tomon kerak — “3 tomon” rejimini tanlang.'] },
        );
      },
    },
  ],
  diagram: ({ nums, text, mode }): DiagramSpec => {
    if (mode === 'base') {
      const a = nums.a ?? 4;
      const h = nums.h ?? 2.5;
      const top = { x: a * 0.35, y: h };
      const foot = { x: a * 0.35, y: 0 };
      return {
        polygon: [{ x: 0, y: 0 }, { x: a, y: 0 }, top],
        segments: [{ a: top, b: foot, dashed: true }],
        labels: [
          { a: { x: 0, y: 0 }, b: { x: a, y: 0 }, text: text.a },
          { a: foot, b: top, text: text.h, place: 'right' },
        ],
        rightAngles: [{ at: foot, t1: { x: a, y: 0 }, t2: top }],
      };
    }
    let a = nums.a ?? 4;
    let b = nums.b ?? 3.4;
    let c = nums.c ?? 3;
    if (!(a + b > c && a + c > b && b + c > a)) {
      a = 4;
      b = 3.4;
      c = 3;
    }
    const x = (a * a + c * c - b * b) / (2 * a);
    const y = Math.sqrt(Math.max(c * c - x * x, 0));
    const B = { x: 0, y: 0 };
    const C = { x: a, y: 0 };
    const A = { x, y };
    return {
      polygon: [B, C, A],
      labels: [
        { a: B, b: C, text: text.a },
        { a: C, b: A, text: text.b },
        { a: A, b: B, text: text.c },
      ],
    };
  },
};

