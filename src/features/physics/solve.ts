import { Fraction } from '../../utils/fraction';
import type { Answer, GeoSolution } from '../geometry/types';
import { exactApprox, exactTex, plainNum, texNum } from './format';
import { PhysicsError, type FormulaDef, type Quantity, type Step } from './types';
import { findUnit, siUnit } from './units';

/** Bitta maydon: kiritilgan matn va tanlangan birlik */
export interface FieldInput {
  raw: string;
  unit: string;
}

/** Natija — Solver/Geometriya'dagi yechim turining o'zi */
export type PhysicsSolution = GeoSolution;

/** Maydondagi matnni kasrga aylantiradi (ishora qoidasi bilan) */
export function parseValue(raw: string, q: Quantity): { value: Fraction; tex: string } {
  const s = raw.trim().replace(/\s+/g, '').replace('−', '-');
  const label = `“${q.plain}” (${q.name})`;
  let value: Fraction;
  let tex = '';
  const m = s.match(/^([+-]?)(\d+(?:[.,]\d+)?)$/);
  const f = s.match(/^([+-]?)(\d+)\/(\d+)$/);
  try {
    if (m) {
      if (m[2].replace(/[.,]/, '').length > 12) throw new PhysicsError(`${label} juda katta yoki juda uzun son.`);
      value = Fraction.fromDecimalString(m[2]);
      if (m[1] === '-') value = value.neg();
    } else if (f) {
      const d = Number(f[3]);
      if (d === 0) throw new PhysicsError(`${label}: kasr maxraji nol bo‘lishi mumkin emas.`);
      value = new Fraction(Number(f[2]), d);
      if (f[1] === '-') value = value.neg();
    } else {
      throw new PhysicsError(`${label} maydoniga faqat son yozing (masalan: 5, 2,5, −3 yoki 3/4).`);
    }
  } catch (e) {
    if (e instanceof PhysicsError) throw e;
    throw new PhysicsError(`${label} maydonidagi sonni tushunib bo‘lmadi.`);
  }
  tex = texNum(value);

  if (q.sign !== 'any' && value.isNegative()) {
    throw new PhysicsError(`${label} manfiy bo‘lishi mumkin emas.`);
  }
  if (q.sign === 'positive' && value.isZero()) {
    throw new PhysicsError(`${label} nolga teng bo‘lishi mumkin emas.`);
  }
  return { value, tex };
}

/**
 * Formulani yechadi: bitta bo'sh maydonni topadi, qolganlarini SI ga o'tkazadi,
 * formulani yechib, javobni SI da va tanlangan birlikda beradi.
 */
export function solvePhysics(formula: FormulaDef, inputs: Record<string, FieldInput | undefined>, g: Fraction): PhysicsSolution {
  const qs = formula.quantities;
  const empty = qs.filter((q) => !(inputs[q.key]?.raw ?? '').trim());
  if (empty.length === 0) {
    throw new PhysicsError('Hamma maydon to‘ldirilgan. Topilishi kerak bo‘lgan bitta kattalikni bo‘sh qoldiring.');
  }
  if (empty.length > 1) {
    throw new PhysicsError(
      `${empty.length} ta maydon bo‘sh (${empty.map((q) => q.plain).join(', ')}). ` +
        'Faqat bittasini — topilishi kerak bo‘lgan kattalikni bo‘sh qoldiring.',
    );
  }
  const X = empty[0];

  const steps: Step[] = [{ tex: formula.tex, note: formula.note }];
  const si: Record<string, Fraction> = {};
  const givenParts: string[] = [];
  const conversions: Step[] = [];

  for (const q of qs) {
    if (q.key === X.key) continue;
    const input = inputs[q.key]!;
    const { value, tex } = parseValue(input.raw, q);
    const unit = findUnit(q.dim, input.unit);
    const base = siUnit(q.dim);
    givenParts.push(`${q.sym} = ${tex}\\,${unit.tex}`);
    const siValue = value.mul(unit.factor);
    si[q.key] = siValue;
    if (unit.id !== base.id) {
      conversions.push({
        tex: `${tex}\\,${unit.tex} = ${tex} \\cdot ${texNum(unit.factor)}\\,${base.tex} = ${texNum(siValue)}\\,${base.tex}`,
        note: `${q.name[0].toUpperCase()}${q.name.slice(1)}ni SI birligiga (${base.label}) o‘tkazamiz: ${unit.note ?? ''}.`,
      });
    }
  }

  if (formula.usesG) {
    si.g = g;
    givenParts.push(`g = ${texNum(g)}\\,\\text{m/s}^2`);
  }
  givenParts.push(`${X.sym} = \\,?`);

  if (conversions.length) steps.push(...conversions);
  else steps.push({ tex: '\\text{SI birliklar}\\;\\checkmark', note: 'Barcha kattaliklar SI birliklarida berilgan — o‘tkazish shart emas.' });

  const base = siUnit(X.dim);
  const out = formula.solve(X.key, { si, unitTex: `\\,${base.tex}` });
  steps.push(...out.steps);
  const value = out.value;

  // Natija ma'noga ega ekanini tekshirish (masalan, vaqt manfiy chiqmasligi kerak)
  const num = value.toNumber();
  if (X.sign === 'positive' && num <= 1e-15) {
    throw new PhysicsError(
      `Natijada ${X.name} (${X.plain}) ${num === 0 ? 'nolga teng' : 'manfiy'} chiqdi — bunday bo‘lishi mumkin emas. Qiymatlarni tekshiring.`,
    );
  }
  if (X.sign === 'nonneg' && num < -1e-15) {
    throw new PhysicsError(`Natijada ${X.name} (${X.plain}) manfiy chiqdi — qiymatlarni tekshiring.`);
  }

  const answers: Answer[] = [
    {
      label: `${X.name[0].toUpperCase()}${X.name.slice(1)} (SI)`,
      tex: `${X.sym} = ${exactTex(value)}\\,${base.tex}`,
      approx: withUnit(exactApprox(value), base.label),
    },
  ];

  // Tanlangan birlikda ham
  const chosen = findUnit(X.dim, inputs[X.key]?.unit);
  if (chosen.id !== base.id) {
    const inUnit = value.scale(Fraction.ONE.div(chosen.factor));
    steps.push({
      tex: `${exactTex(value)}\\,${base.tex} = ${exactTex(value)} : ${texNum(chosen.factor)}\\,${chosen.tex} = ${exactTex(inUnit)}\\,${chosen.tex}`,
      note: `Javobni tanlangan birlikka (${chosen.label}) o‘tkazamiz: ${chosen.note ?? ''}.`,
    });
    answers.push({
      label: `Tanlangan birlikda (${chosen.label})`,
      tex: `${X.sym} = ${exactTex(inUnit)}\\,${chosen.tex}`,
      approx: withUnit(exactApprox(inUnit), chosen.label),
    });
  }

  const notes: string[] = [];
  if (formula.usesG) notes.push(`Hisobda g = ${plainNum(g)} m/s² olindi.`);

  return {
    title: `${X.name[0].toUpperCase()}${X.name.slice(1)}ni topish`,
    problemTex: givenParts.join(', \\; '),
    steps,
    answers,
    answerTex: answers.map((a) => a.tex).join(', \\quad '),
    extra: answers.find((a) => a.approx)?.approx,
    notes,
  };
}

const withUnit = (a: string | undefined, unit: string) => (a ? `${a} ${unit}` : undefined);

