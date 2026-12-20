import { Fraction } from '../../utils/fraction';
import { approx } from '../../utils/format';
import { squareSplit } from '../solver/solvers/common';
import { Exact } from './exact';
import { GeometryError, type Answer, type GeoSolution, type Num, type Step } from './types';

/**
 * Maydondagi matnni tekshirib, musbat songa aylantiradi.
 * Qabul qilinadi: 5, 2.5, 2,5, 3/4.
 */
export function parseNum(raw: string, name: string): Num {
  const s = raw.trim().replace(/\s+/g, '');
  if (!s) throw new GeometryError(`“${name}” maydoni bo‘sh — qiymat kiriting.`);
  if (s.startsWith('-') || s.startsWith('−')) {
    throw new GeometryError(`“${name}” manfiy bo‘lishi mumkin emas — uzunlik musbat son bo‘ladi.`);
  }
  const clean = s.replace(/^\+/, '');

  let value: Fraction;
  let tex: string;
  try {
    if (/^\d+([.,]\d+)?$/.test(clean)) {
      if (clean.replace(/[.,]/, '').length > 10) throw new GeometryError(`“${name}” juda katta yoki juda uzun son.`);
      value = Fraction.fromDecimalString(clean);
      tex = clean.replace(/[.,]/, '{,}');
    } else if (/^\d+\/\d+$/.test(clean)) {
      const [n, d] = clean.split('/').map(Number);
      if (d === 0) throw new GeometryError(`“${name}”: kasr maxraji nol bo‘lishi mumkin emas.`);
      if (n > 1e9 || d > 1e9) throw new GeometryError(`“${name}” juda katta son.`);
      value = new Fraction(n, d);
      tex = `\\frac{${n}}{${d}}`;
    } else {
      throw new GeometryError(`“${name}” maydoniga faqat son yozing (masalan: 5, 2,5 yoki 3/4).`);
    }
  } catch (e) {
    if (e instanceof GeometryError) throw e;
    throw new GeometryError(`“${name}” maydonidagi sonni tushunib bo‘lmadi.`);
  }

  if (value.isZero()) throw new GeometryError(`“${name}” noldan katta bo‘lishi kerak.`);
  return { value, tex, raw: clean.replace('.', ',') };
}

/** Kasrni LaTeX'da yozish */
export const fx = (f: Fraction) => f.toLatex();

/** Kasrni oddiy matnda: chekli o'nli bo'lsa "2,5", aks holda "7/3" */
export function fmt(f: Fraction): string {
  let d = f.d;
  while (d % 2 === 0) d /= 2;
  while (d % 5 === 0) d /= 5;
  if (d === 1) return String(f.toNumber()).replace('.', ',');
  return `${f.n}/${f.d}`;
}

/** Kvadratga ko'tarish yozuvi: 5^2, \left(\frac{3}{4}\right)^2 */
export const sq = (n: Num) => (n.tex.includes('\\frac') ? `\\left(${n.tex}\\right)^2` : `${n.tex}^2`);

/**
 * Tengliklar zanjiri: chain("S", "5^2", "25") → "S = 5^2 = 25".
 * Bir xil qismlar takrorlanmaydi; 3 va undan ko'p qism bo'lsa — telefon ekraniga sig'ishi uchun ko'p qatorli.
 */
export function chain(lhs: string, ...parts: string[]): string {
  const uniq = parts.filter((p, i) => i === 0 || p !== parts[i - 1]);
  if (uniq.length <= 2) return [lhs, ...uniq].join(' = ');
  return `\\begin{aligned} ${lhs} &= ${uniq.join(' \\\\ &= ')} \\end{aligned}`;
}

/** Natija qatori: "S = 25\pi  ≈ 78.54" */
export function answer(label: string, symbol: string, value: Exact): Answer {
  return {
    label,
    tex: `${symbol} = ${value.toLatex()}`,
    approx: value.isInteger() ? undefined : approx(value.toNumber(), 3),
  };
}

/** Ildiz ostidagi kasrni soddalashtirish qadami uchun izoh */
export function sqrtNote(f: Fraction): string {
  if (f.isInteger()) {
    const { s, m } = squareSplit(f.n);
    if (m === 1) return `${f.n} — to‘liq kvadrat: ${s}² = ${f.n}.`;
    if (s === 1) return `${f.n} ni soddalashtirib bo‘lmaydi — javob ildiz ko‘rinishida qoladi.`;
    return `Ildiz ostidan to‘liq kvadratni chiqaramiz: ${f.n} = ${s * s} · ${m}, √${s * s} = ${s}.`;
  }
  return 'Ildizni soddalashtiramiz: √(n/d) = √n / √d.';
}

/** Yechimni yig'ish */
export function finish(
  title: string,
  problemTex: string,
  steps: Step[],
  answers: Answer[],
  extra?: Partial<Pick<GeoSolution, 'notes' | 'found'>>,
): GeoSolution {
  const approxText = answers
    .filter((a) => a.approx)
    .map((a) => `${a.label}: ≈ ${a.approx}`)
    .join(', ');
  return {
    title,
    problemTex,
    steps,
    answers,
    answerTex: answers.map((a) => a.tex).join(', \\quad '),
    extra: approxText || undefined,
    ...extra,
  };
}

/** Berilganlar satri: "a = 5, \; b = 3" */
export function given(pairs: Array<[string, Num | undefined]>): string {
  return pairs
    .filter((p): p is [string, Num] => p[1] !== undefined)
    .map(([k, n]) => `${k} = ${n.tex}`)
    .join(', \\; ');
}

export { Exact, Fraction };
