/** Yechimning bitta qadami */
export interface Step {
  /** Qadamdagi matematik ifoda (LaTeX) */
  tex: string;
  /** O'zbekcha qisqa tushuntirish */
  note: string;
}

export type ProblemKind = 'linear' | 'quadratic' | 'sqrt';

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
}

/** Foydalanuvchiga ko'rsatiladigan tushunarli xato */
export class SolveError extends Error {}
