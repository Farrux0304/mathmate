/**
 * Kontent tuzilmasi: mavzularning yassi ro'yxati, har biri bitta bo'limga (category) tegishli.
 * Yangi mavzu qo'shish uchun faqat src/content/algebra.ts fayliga yozuv qo'shiladi — kod o'zgarmaydi.
 */

/** Mavzu turi: oddiy mavzu, masalalar, laboratoriya ishi yoki loyiha ishi */
export type TopicKind = 'topic' | 'problems' | 'lab' | 'project';

/**
 * Mavzu ichida ochiladigan mavjud hisoblagichlar:
 *  - solver   — tenglama yechuvchi (chiziqli, kvadrat, ildiz)
 *  - graph    — funksiya grafigini chizgich
 *  - geometry — planimetriya shakllari (yuza, perimetr)
 *  - physics  — fizika formulalari hisoblagichi
 */
export type ToolId = 'solver' | 'graph' | 'geometry' | 'physics';

export interface Example {
  /** Masala sharti */
  problem: string;
  /** Javob yoki qisqa yechim */
  answer: string;
  /** true bo'lsa, problem va answer LaTeX sifatida chiqariladi */
  tex?: boolean;
}

/** Jadval: sarlavha qatori va satrlar (oddiy matn) */
export interface Table {
  caption?: string;
  head: string[];
  rows: string[][];
}

/** Manba: nomi va havolasi */
export interface Source {
  title: string;
  url: string;
  /** Qo'shimcha izoh (masalan, matn qanday tayyorlangani) */
  note?: string;
}

/** Mavzu mazmuni (bo'lim va qidiruv ma'lumotisiz) */
export interface TopicContent {
  /** Takrorlanmas identifikator */
  id: string;
  title: string;
  kind: TopicKind;
  /** Mavzuga mos hisoblagichlar */
  tools?: ToolId[];
  /** Fizika hisoblagichida ko'rsatiladigan bo'limlar (features/physics/topics.ts dagi id lar). Berilmasa — hammasi. */
  physicsTopics?: string[];
  /** features/formulas/data.ts dagi formulalar id lari */
  formulas?: string[];
  /** Nazariya: har bir element — alohida xatboshi */
  theory?: string[];
  /** Nazariyadan keyin ko'rsatiladigan jadval (masalan, holatlar jadvali) */
  theoryTable?: Table;
  examples?: Example[];
  /** Mazmun to'liq tekshirilganmi. Yo'q yoki false — sahifada ogohlantirish chiqadi. */
  verified?: boolean;
  /** Mavzu sahifasining pastida "Manbalar" bo'limida ko'rsatiladi */
  sources?: Source[];
}

/** Bo'limlar (categories.ts). Oxirgi ikkitasi — hozircha yashirilgan fanlar uchun. */
export type CategoryId =
  | 'sonlar'
  | 'darajalar'
  | 'ifodalar'
  | 'tenglamalar'
  | 'tengsizliklar'
  | 'funksiyalar'
  | 'logarifm'
  | 'trigonometriya'
  | 'ketma-ketliklar'
  | 'geometriya'
  | 'fizika';

export interface Topic extends TopicContent {
  category: CategoryId;
  /** Qidiruv uchun sinonim va so'zlar */
  keywords: string[];
  /** Qo'shilgan sana: 'YYYY-MM-DD' */
  addedAt: string;
}

export type SubjectId = 'algebra' | 'geometry' | 'physics';

export interface Category {
  id: CategoryId;
  title: string;
  /** Kartadagi qisqa belgi */
  glyph: string;
  /** Rang shu fandan olinadi */
  subject: SubjectId;
}

/** Eski ko'rinish (Fan → Bob → Mavzu): faqat yashirilgan geometry.ts va physics.ts shunday yozilgan */
export interface Chapter {
  id: string;
  title: string;
  topics: TopicContent[];
}

export interface Subject {
  id: SubjectId;
  title: string;
  description: string;
  chapters: Chapter[];
}

export const KIND_LABELS: Record<TopicKind, string> = {
  topic: 'Mavzu',
  problems: 'Masalalar',
  lab: 'Laboratoriya ishi',
  project: 'Loyiha ishi',
};
