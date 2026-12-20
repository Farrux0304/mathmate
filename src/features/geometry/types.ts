import type { Fraction } from '../../utils/fraction';
import type { Solution, Step } from '../solver/types';

export type { Step };

/** Kiritilgan va tekshirilgan son */
export interface Num {
  /** Aniq qiymat (kasr) */
  value: Fraction;
  /** LaTeX ko'rinishi — foydalanuvchi yozganidek (2{,}5 yoki \frac{3}{4}) */
  tex: string;
  /** Foydalanuvchi yozgan matn */
  raw: string;
}

export type Values = Record<string, Num | undefined>;

export interface FieldDef {
  key: string;
  /** Maydon nomi, masalan "a — tomon" */
  label: string;
  placeholder?: string;
  /** Bo'sh qoldirish mumkin */
  optional?: boolean;
}

/** Natijalardan biri: yuza, perimetr, diagonal va h.k. */
export interface Answer {
  label: string;
  /** Aniq javob LaTeX'da, masalan "S = 25\pi" */
  tex: string;
  /** Taxminiy o'nli qiymat (agar javob butun son bo'lmasa) */
  approx?: string;
}

/**
 * Geometriya yechimi — Solver'dagi Solution turining o'zi (kind'siz),
 * qo'shimcha ravishda bir nechta javob va izohlar bilan.
 */
export type GeoSolution = Omit<Solution, 'kind'> & {
  answers: Answer[];
  notes?: string[];
  /** Hisoblab topilgan o'lchamlar — chizmada ko'rsatish uchun (key → {qiymat, yozuv}) */
  found?: Record<string, { value: number; text: string }>;
};

export interface ShapeMode {
  id: string;
  label: string;
  fields: FieldDef[];
  compute: (v: Values) => GeoSolution;
}

// ——— Chizma ta'rifi (matematik koordinatalarda, y yuqoriga) ———
export interface P {
  x: number;
  y: number;
}

export interface EdgeLabel {
  a: P;
  b: P;
  text: string;
  /** Joylashuvni majburan belgilash (aks holda shakldan tashqariga) */
  place?: 'above' | 'below' | 'right' | 'left';
}

export interface DiagramSpec {
  polygon?: P[];
  circle?: { c: P; r: number };
  segments?: Array<{ a: P; b: P; dashed?: boolean }>;
  labels: EdgeLabel[];
  rightAngles?: Array<{ at: P; t1: P; t2: P }>;
  dots?: P[];
}

/** Chizma uchun: key → son (bo'sh yoki xato bo'lsa yo'q) va key → yozuv ("a = 5" yoki "a") */
export type DiagramInput = {
  nums: Record<string, number | undefined>;
  text: Record<string, string>;
  mode: string;
};

export interface ShapeDef {
  id: string;
  name: string;
  modes: ShapeMode[];
  diagram: (d: DiagramInput) => DiagramSpec;
}

/** Foydalanuvchiga ko'rsatiladigan tushunarli xato */
export class GeometryError extends Error {}
