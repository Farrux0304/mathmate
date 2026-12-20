import type { Fraction } from '../../utils/fraction';
import type { Exact } from '../geometry/exact';
import type { Step } from '../solver/types';
import type { DimId } from './units';

export type { Step };

/**
 * Ishora cheklovi:
 * positive — faqat musbat (vaqt, massa, hajm...);
 * nonneg — manfiy bo'lmagan (tezlik moduli);
 * any — har qanday (tezlanish manfiy bo'lishi mumkin — sekinlanish).
 */
export type SignRule = 'positive' | 'nonneg' | 'any';

export interface Quantity {
  key: string;
  /** LaTeX belgisi: v, v_0, \rho */
  sym: string;
  /** Oddiy matndagi belgi (xato xabarlari uchun): v₀, ρ */
  plain: string;
  /** O'zbekcha nomi */
  name: string;
  dim: DimId;
  sign: SignRule;
}

/** Formula yechuvchisiga beriladigan narsalar */
export interface SolveContext {
  /** SI birliklardagi qiymatlar (g ham shu yerda, agar formula ishlatsa) */
  si: Record<string, Fraction>;
  /** Topilayotgan kattalikning SI birligi (LaTeX, oldida bo'sh joy bilan) */
  unitTex: string;
}

export interface SolveOut {
  steps: Step[];
  value: Exact;
}

export interface FormulaDef {
  id: string;
  /** Asosiy formula LaTeX'da */
  tex: string;
  /** Formulaning ma'nosi (birinchi qadam izohi) */
  note: string;
  quantities: Quantity[];
  /** Erkin tushish tezlanishi g ishlatiladimi */
  usesG?: boolean;
  solve: (unknown: string, ctx: SolveContext) => SolveOut;
}

export type SchemeId = 'uniform' | 'accelerated' | 'freefall' | 'newton' | 'weight' | 'work' | 'pressure' | 'density';

export interface Topic {
  id: SchemeId;
  name: string;
  formulas: FormulaDef[];
}

/** Foydalanuvchiga ko'rsatiladigan tushunarli xato */
export class PhysicsError extends Error {}
