/** Son o'qidagi yoki parabola chizmasidagi nuqta (ildiz / chegara) */
export interface FigurePoint {
  /** Chizish uchun taxminiy qiymat */
  value: number;
  /** Chizmadagi yozuv (oddiy matn): 2, −3/2, 1−√2 */
  label: string;
  /** true — nuqta yechimga kiradi (to'la doira), false — kirmaydi (bo'sh doira) */
  closed: boolean;
}

/**
 * Son o'qi: nuqtalar o'sish tartibida, oraliqlar soni = nuqtalar + 1.
 * signs[i] — i-oraliqdagi ifoda ishorasi, shaded[i] — oraliq yechimga kiradimi.
 */
export interface NumberLineFigure {
  type: 'numberLine';
  variable: string;
  points: FigurePoint[];
  signs: Array<'+' | '-' | '0'>;
  shaded: boolean[];
}

/** Parabola sxemasi: tarmoqlari yo'nalishi, x o'qi bilan kesishish nuqtalari va yechim oraliqlari */
export interface ParabolaFigure {
  type: 'parabola';
  variable: string;
  /** true — tarmoqlari yuqoriga (a > 0) */
  up: boolean;
  /** 0, 1 (urinish) yoki 2 ta nuqta */
  points: FigurePoint[];
  /** Oraliqlar (nuqtalar + 1 ta) yechimga kiradimi — x o'qida bo'yaladi */
  shaded: boolean[];
}

export type Figure = NumberLineFigure | ParabolaFigure;

/** Yechimning bitta qadami */
export interface Step {
  /** Qadamdagi matematik ifoda (LaTeX) */
  tex: string;
  /** O'zbekcha qisqa tushuntirish */
  note: string;
  /** Qadamga ilova qilingan chizma */
  figure?: Figure;
}

export type ProblemKind = 'linear' | 'quadratic' | 'inequality' | 'sqrt';

/** Oraliq chegarasi: value — aniq qiymat yozuvlari bilan */
export interface Bound {
  /** Taxminiy qiymat (tekshiruv va chizma uchun) */
  approx: number;
  /** Oddiy matn: 2, −1, 1−√2, 3/2 */
  plain: string;
  /** LaTeX: 2, -1, 1-\sqrt{2}, \frac{3}{2} */
  tex: string;
  /** Chegara oraliqqa kiradimi */
  closed: boolean;
}

/** Sonlar oralig'i; from/to = null — cheksizlik (−∞ / ∞) */
export interface Interval {
  from: Bound | null;
  to: Bound | null;
}

export interface Solution {
  kind: ProblemKind;
  /** Masala turi nomi, masalan "Chiziqli tenglama" */
  title: string;
  /** Kiritilgan masala (LaTeX) */
  problemTex: string;
  steps: Step[];
  /** Yakuniy javob (LaTeX) */
  answerTex: string;
  /** Qo'shimcha izoh (masalan, taxminiy qiymat yoki tekshiruv) */
  extra?: string;
  /** Tengsizlik javobi oddiy matnda: "(−∞; 2) ∪ (3; ∞)", "barcha haqiqiy sonlar" */
  answerText?: string;
  /** Tengsizlik yechimlar to'plami (o'sish tartibidagi oraliqlar; bo'sh — yechim yo'q) */
  set?: Interval[];
}

/** Foydalanuvchiga ko'rsatiladigan tushunarli xato */
export class SolveError extends Error {}
