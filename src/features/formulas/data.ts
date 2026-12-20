export type FormulaTopic = 'algebra' | 'geometry' | 'physics';

export interface Formula {
  id: string;
  topic: FormulaTopic;
  name: string;
  tex: string;
  /** Qisqa tushuntirish */
  description: string;
  /** Belgilar ma'nosi: [belgi (LaTeX), izoh] */
  legend?: Array<[string, string]>;
}

export const TOPIC_LABELS: Record<FormulaTopic, string> = {
  algebra: 'Algebra',
  geometry: 'Geometriya',
  physics: 'Fizika',
};

export const TOPIC_ORDER: FormulaTopic[] = ['algebra', 'geometry', 'physics'];

export const FORMULAS: Formula[] = [
  // ——— Algebra ———
  {
    id: 'sum-square',
    topic: 'algebra',
    name: 'Yig‘indining kvadrati',
    tex: '(a + b)^2 = a^2 + 2ab + b^2',
    description: 'Qisqa ko‘paytirish formulasi: ikki son yig‘indisining kvadrati.',
  },
  {
    id: 'diff-square',
    topic: 'algebra',
    name: 'Ayirmaning kvadrati',
    tex: '(a - b)^2 = a^2 - 2ab + b^2',
    description: 'Qisqa ko‘paytirish formulasi: ikki son ayirmasining kvadrati.',
  },
  {
    id: 'squares-diff',
    topic: 'algebra',
    name: 'Kvadratlar ayirmasi',
    tex: 'a^2 - b^2 = (a - b)(a + b)',
    description: 'Ikki son kvadratlarining ayirmasi ular ayirmasi va yig‘indisining ko‘paytmasiga teng.',
  },
  {
    id: 'quadratic-roots',
    topic: 'algebra',
    name: 'Kvadrat tenglama ildizlari',
    tex: '\\begin{gathered} D = b^2 - 4ac \\\\ x_{1,2} = \\frac{-b \\pm \\sqrt{D}}{2a} \\end{gathered}',
    description: 'ax² + bx + c = 0 tenglamaning ildizlari. D > 0 — ikki ildiz, D = 0 — bitta, D < 0 — haqiqiy ildiz yo‘q.',
    legend: [
      ['a, b, c', 'tenglama koeffitsiyentlari (a ≠ 0)'],
      ['D', 'diskriminant'],
    ],
  },

  // ——— Geometriya ———
  {
    id: 'pythagoras',
    topic: 'geometry',
    name: 'Pifagor teoremasi',
    tex: 'c^2 = a^2 + b^2',
    description: 'To‘g‘ri burchakli uchburchakda gipotenuza kvadrati katetlar kvadratlari yig‘indisiga teng.',
    legend: [
      ['a, b', 'katetlar'],
      ['c', 'gipotenuza'],
    ],
  },
  {
    id: 'circle-area',
    topic: 'geometry',
    name: 'Doira yuzi va aylana uzunligi',
    tex: '\\begin{gathered} S = \\pi r^2 \\\\ C = 2\\pi r \\end{gathered}',
    description: 'Radiusi r bo‘lgan doiraning yuzi va aylananing uzunligi.',
    legend: [
      ['r', 'radius'],
      ['\\pi', '≈ 3,14159'],
    ],
  },
  {
    id: 'triangle-area',
    topic: 'geometry',
    name: 'Uchburchak yuzi',
    tex: 'S = \\frac{1}{2} a h',
    description: 'Uchburchak yuzi asosi va unga tushirilgan balandlik ko‘paytmasining yarmiga teng.',
    legend: [
      ['a', 'asos'],
      ['h', 'asosga tushirilgan balandlik'],
    ],
  },

  // ——— Fizika ———
  {
    id: 'speed',
    topic: 'physics',
    name: 'Tekis harakat tezligi',
    tex: 'v = \\frac{s}{t}',
    description: 'Tezlik — bosib o‘tilgan yo‘lning shu yo‘lga sarflangan vaqtga nisbati.',
    legend: [
      ['v', 'tezlik (m/s)'],
      ['s', 'yo‘l (m)'],
      ['t', 'vaqt (s)'],
    ],
  },
  {
    id: 'newton-2',
    topic: 'physics',
    name: 'Nyutonning ikkinchi qonuni',
    tex: 'F = m a',
    description: 'Jismga ta’sir etuvchi kuch uning massasi va tezlanishi ko‘paytmasiga teng.',
    legend: [
      ['F', 'kuch (N)'],
      ['m', 'massa (kg)'],
      ['a', 'tezlanish (m/s²)'],
    ],
  },
  {
    id: 'kinetic-energy',
    topic: 'physics',
    name: 'Kinetik energiya',
    tex: 'E_k = \\frac{m v^2}{2}',
    description: 'Harakatlanayotgan jismning energiyasi.',
    legend: [
      ['E_k', 'kinetik energiya (J)'],
      ['m', 'massa (kg)'],
      ['v', 'tezlik (m/s)'],
    ],
  },
];
