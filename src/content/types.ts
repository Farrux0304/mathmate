/**
 * Fanlar kontenti tuzilmasi: Fan → Bob → Mavzu.
 * Yangi mavzu qo'shish uchun faqat src/content/<fan>.ts fayliga yozuv qo'shiladi — kod o'zgarmaydi.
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

export interface Topic {
  /** Fan ichida takrorlanmas identifikator */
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
  /** Mazmun darslik bilan tekshirilganmi. Yo'q yoki false — sahifada ogohlantirish chiqadi. */
  verified?: boolean;
  /** Mavzu sahifasining pastida "Manbalar" bo'limida ko'rsatiladi */
  sources?: Source[];
}

export interface Chapter {
  id: string;
  title: string;
  topics: Topic[];
}

export type SubjectId = 'algebra' | 'geometry' | 'physics';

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
