import type { Category } from './types';

/** Bo'limlar — bosh sahifada shu tartibda chiqadi (kamida bitta mavzusi borlari) */
export const CATEGORIES: Category[] = [
  { id: 'sonlar', title: 'Sonlar va kasrlar', glyph: '½', subject: 'algebra' },
  { id: 'darajalar', title: 'Darajalar va ildizlar', glyph: '√', subject: 'algebra' },
  { id: 'ifodalar', title: 'Ifodalarni soddalashtirish', glyph: 'a+b', subject: 'algebra' },
  { id: 'tenglamalar', title: 'Tenglamalar', glyph: 'x=', subject: 'algebra' },
  { id: 'tengsizliklar', title: 'Tengsizliklar', glyph: '≤', subject: 'algebra' },
  { id: 'funksiyalar', title: 'Funksiyalar va grafiklar', glyph: 'f(x)', subject: 'algebra' },
  { id: 'logarifm', title: 'Ko‘rsatkichli va logarifmik', glyph: 'log', subject: 'algebra' },
  { id: 'trigonometriya', title: 'Trigonometriya', glyph: 'sin', subject: 'algebra' },
  { id: 'ketma-ketliklar', title: 'Ketma-ketliklar', glyph: 'aₙ', subject: 'algebra' },
  // Yashirilgan fanlar (index.ts dagi ENABLED_SUBJECTS) — yoqilganda bitta bo'lim bo'lib chiqadi
  { id: 'geometriya', title: 'Geometriya', glyph: '△', subject: 'geometry' },
  { id: 'fizika', title: 'Fizika', glyph: 'F', subject: 'physics' },
];
