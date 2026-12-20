import { Exact, Fraction, answer, chain, finish, fx, given, sq, sqrtNote } from '../helpers';
import { GeometryError, type ShapeDef, type Step } from '../types';

export const rightTriangle: ShapeDef = {
  id: 'right-triangle',
  name: 'To‘g‘ri burchakli uchburchak',
  modes: [
    {
      id: 'pythagoras',
      label: 'Pifagor (2 tomon → 3-si)',
      fields: [
        { key: 'a', label: 'a — katet', placeholder: '3', optional: true },
        { key: 'b', label: 'b — katet', placeholder: '4', optional: true },
        { key: 'c', label: 'c — gipotenuza', placeholder: 'bo‘sh qoldiring', optional: true },
      ],
      compute: (v) => {
        const known = (['a', 'b', 'c'] as const).filter((k) => v[k]);
        if (known.length === 3) {
          throw new GeometryError('Uchala tomon ham kiritilgan. Topilishi kerak bo‘lgan tomonni bo‘sh qoldiring.');
        }
        if (known.length < 2) {
          throw new GeometryError('Ikki tomonni kiriting, topilishi kerak bo‘lgan uchinchi tomonni bo‘sh qoldiring.');
        }

        const steps: Step[] = [
          { tex: 'c^2 = a^2 + b^2', note: 'Pifagor teoremasi: gipotenuza kvadrati katetlar kvadratlari yig‘indisiga teng.' },
        ];
        let A: Exact;
        let B: Exact;
        let C: Exact;
        let unknownKey: 'a' | 'b' | 'c';

        if (!v.c) {
          const a = v.a!;
          const b = v.b!;
          const a2 = a.value.mul(a.value);
          const b2 = b.value.mul(b.value);
          const c2 = a2.add(b2);
          C = Exact.sqrt(c2);
          A = Exact.of(a.value);
          B = Exact.of(b.value);
          unknownKey = 'c';
          steps.push(
            { tex: 'c = \\sqrt{a^2 + b^2}', note: 'Gipotenuzani topish uchun ikkala tomondan kvadrat ildiz olamiz.' },
            {
              tex: chain('c', `\\sqrt{${sq(a)} + ${sq(b)}}`, `\\sqrt{${fx(a2)} + ${fx(b2)}}`, `\\sqrt{${fx(c2)}}`),
              note: 'Katetlar qiymatini qo‘yamiz.',
            },
            { tex: chain(`\\sqrt{${fx(c2)}}`, C.toLatex()), note: sqrtNote(c2) },
          );
        } else {
          const c = v.c;
          const leg = (v.a ?? v.b)!;
          const legName = v.a ? 'a' : 'b';
          unknownKey = v.a ? 'b' : 'a';
          if (c.value.sub(leg.value).toNumber() <= 0) {
            throw new GeometryError(`Gipotenuza (c) katetdan (${legName}) katta bo‘lishi kerak — u eng uzun tomon.`);
          }
          const c2 = c.value.mul(c.value);
          const l2 = leg.value.mul(leg.value);
          const x2 = c2.sub(l2);
          const X = Exact.sqrt(x2);
          C = Exact.of(c.value);
          if (unknownKey === 'a') {
            A = X;
            B = Exact.of(leg.value);
          } else {
            A = Exact.of(leg.value);
            B = X;
          }
          const u = unknownKey;
          steps.push(
            { tex: `${u}^2 = c^2 - ${legName}^2`, note: `Noma’lum katet ${u} ni topish uchun ${legName}² ni boshqa tomonga o‘tkazamiz.` },
            { tex: `${u} = \\sqrt{c^2 - ${legName}^2}`, note: 'Ikkala tomondan kvadrat ildiz olamiz.' },
            {
              tex: chain(u, `\\sqrt{${sq(c)} - ${sq(leg)}}`, `\\sqrt{${fx(c2)} - ${fx(l2)}}`, `\\sqrt{${fx(x2)}}`),
              note: 'Qiymatlarni qo‘yamiz.',
            },
            { tex: chain(`\\sqrt{${fx(x2)}}`, X.toLatex()), note: sqrtNote(x2) },
          );
        }

        const S = A.mul(B).scale(new Fraction(1, 2));
        const P = A.add(B).add(C);
        steps.push(
          { tex: 'S = \\frac{a \\cdot b}{2}', note: 'To‘g‘ri burchakli uchburchak yuzi — katetlar ko‘paytmasining yarmi.' },
          { tex: chain('S', `\\frac{${A.toLatex()} \\cdot ${B.toLatex()}}{2}`, S.toLatex()), note: 'Katetlarni qo‘yamiz.' },
          { tex: 'P = a + b + c', note: 'Perimetr — uchta tomon yig‘indisi.' },
          { tex: chain('P', `${A.toLatex()} + ${B.toLatex()} + ${C.toLatex()}`, P.toLatex()), note: 'Tomonlarni qo‘shamiz (ildizli hadlar alohida qoladi).' },
        );

        const unknownValue = unknownKey === 'a' ? A : unknownKey === 'b' ? B : C;
        const sideLabel = unknownKey === 'c' ? 'Gipotenuza' : 'Katet';
        return finish(
          'To‘g‘ri burchakli uchburchak',
          given([
            ['a', v.a],
            ['b', v.b],
            ['c', v.c],
          ]),
          steps,
          [answer(sideLabel, unknownKey, unknownValue), answer('Yuza', 'S', S), answer('Perimetr', 'P', P)],
          { found: { [unknownKey]: { value: unknownValue.toNumber(), text: unknownValue.toPlain() } } },
        );
      },
    },
  ],
  diagram: ({ nums, text }) => {
    let { a, b } = nums;
    const { c } = nums;
    if (a === undefined && b !== undefined && c !== undefined && c > b) a = Math.sqrt(c * c - b * b);
    if (b === undefined && a !== undefined && c !== undefined && c > a) b = Math.sqrt(c * c - a * a);
    a = a ?? 4;
    b = b ?? 3;
    const O = { x: 0, y: 0 };
    const X = { x: a, y: 0 };
    const Y = { x: 0, y: b };
    return {
      polygon: [O, X, Y],
      labels: [
        { a: O, b: X, text: text.a },
        { a: O, b: Y, text: text.b },
        { a: X, b: Y, text: text.c },
      ],
      rightAngles: [{ at: O, t1: X, t2: Y }],
    };
  },
};
