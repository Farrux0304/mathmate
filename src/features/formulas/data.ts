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
  {
    id: 'trig-basic',
    topic: 'algebra',
    name: 'Asosiy trigonometrik ayniyatlar',
    tex: '\\begin{gathered} \\sin^2\\alpha + \\cos^2\\alpha = 1 \\\\[14pt] \\operatorname{tg} \\alpha = \\frac{\\sin \\alpha}{\\cos \\alpha}, \\\\[4pt] \\cos \\alpha \\neq 0 \\\\[14pt] \\operatorname{ctg} \\alpha = \\frac{\\cos \\alpha}{\\sin \\alpha}, \\\\[4pt] \\sin \\alpha \\neq 0 \\\\[14pt] \\operatorname{tg} \\alpha \\cdot \\operatorname{ctg} \\alpha = 1, \\\\[4pt] \\sin \\alpha \\cos \\alpha \\neq 0 \\\\[14pt] 1 + \\operatorname{tg}^2\\alpha = \\frac{1}{\\cos^2\\alpha}, \\\\[4pt] \\cos \\alpha \\neq 0 \\\\[14pt] 1 + \\operatorname{ctg}^2\\alpha = \\frac{1}{\\sin^2\\alpha}, \\\\[4pt] \\sin \\alpha \\neq 0 \\end{gathered}',
    description: 'Sinus, kosinus, tangens va kotangens orasidagi eng muhim bog‘lanishlar. Ko‘p formulalar shulardan kelib chiqadi.',
  },
  {
    id: 'trig-values',
    topic: 'algebra',
    name: 'Ba’zi burchaklarning sinusi, kosinusi, tangensi va kotangensining qiymatlari',
    tex: '\\def\\arraystretch{1.8} \\begin{array}{c|cccccc} \\alpha & 0^\\circ \\left(0\\right) & 30^\\circ \\left(\\frac{\\pi}{6}\\right) & 45^\\circ \\left(\\frac{\\pi}{4}\\right) & 60^\\circ \\left(\\frac{\\pi}{3}\\right) & 90^\\circ \\left(\\frac{\\pi}{2}\\right) & 180^\\circ \\left(\\pi\\right) \\\\ \\hline \\sin \\alpha & 0 & \\frac{1}{2} & \\frac{\\sqrt{2}}{2} & \\frac{\\sqrt{3}}{2} & 1 & 0 \\\\ \\cos \\alpha & 1 & \\frac{\\sqrt{3}}{2} & \\frac{\\sqrt{2}}{2} & \\frac{1}{2} & 0 & -1 \\\\ \\operatorname{tg} \\alpha & 0 & \\frac{\\sqrt{3}}{3} & 1 & \\sqrt{3} & \\text{mavjud emas} & 0 \\\\ \\operatorname{ctg} \\alpha & \\text{mavjud emas} & \\sqrt{3} & 1 & \\frac{\\sqrt{3}}{3} & 0 & \\text{mavjud emas} \\end{array}',
    description: 'Eng ko‘p uchraydigan burchaklar jadvali. Qiymati "mavjud emas" bo‘lgan joylarda maxraj nolga teng bo‘ladi.',
  },
  {
    id: 'trig-parity',
    topic: 'algebra',
    name: 'α va (−α) burchaklar',
    tex: '\\begin{gathered} \\sin(-\\alpha) = -\\sin \\alpha \\\\[14pt] \\cos(-\\alpha) = \\cos \\alpha \\\\[14pt] \\operatorname{tg}(-\\alpha) = -\\operatorname{tg} \\alpha \\\\[14pt] \\operatorname{ctg}(-\\alpha) = -\\operatorname{ctg} \\alpha \\end{gathered}',
    description: 'Kosinus juft funksiya, qolganlari (sinus, tangens, kotangens) toq funksiya.',
  },
  {
    id: 'trig-reduction',
    topic: 'algebra',
    name: 'Keltirish formulalari',
    tex: '\\def\\arraystretch{1.8} \\begin{array}{c|cccccccc}  & \\frac{\\pi}{2}-\\alpha & \\frac{\\pi}{2}+\\alpha & \\pi-\\alpha & \\pi+\\alpha & \\frac{3\\pi}{2}-\\alpha & \\frac{3\\pi}{2}+\\alpha & 2\\pi-\\alpha & 2\\pi+\\alpha \\\\ \\hline \\sin & \\cos \\alpha & \\cos \\alpha & \\sin \\alpha & -\\sin \\alpha & -\\cos \\alpha & -\\cos \\alpha & -\\sin \\alpha & \\sin \\alpha \\\\ \\cos & \\sin \\alpha & -\\sin \\alpha & -\\cos \\alpha & -\\cos \\alpha & -\\sin \\alpha & \\sin \\alpha & \\cos \\alpha & \\cos \\alpha \\\\ \\operatorname{tg} & \\operatorname{ctg} \\alpha & -\\operatorname{ctg} \\alpha & -\\operatorname{tg} \\alpha & \\operatorname{tg} \\alpha & \\operatorname{ctg} \\alpha & -\\operatorname{ctg} \\alpha & -\\operatorname{tg} \\alpha & \\operatorname{tg} \\alpha \\\\ \\operatorname{ctg} & \\operatorname{tg} \\alpha & -\\operatorname{tg} \\alpha & -\\operatorname{ctg} \\alpha & \\operatorname{ctg} \\alpha & \\operatorname{tg} \\alpha & -\\operatorname{tg} \\alpha & -\\operatorname{ctg} \\alpha & \\operatorname{ctg} \\alpha \\end{array}',
    description: 'Qator — funksiya, ustun — burchak. Masalan: sin(π/2 − α) = cosα.',
  },
  {
    id: 'trig-addition',
    topic: 'algebra',
    name: 'Qo‘shish formulalari',
    tex: '\\begin{gathered} \\sin(\\alpha+\\beta) = \\\\[4pt] = \\sin \\alpha \\cos \\beta + \\cos \\alpha \\sin \\beta \\\\[14pt] \\sin(\\alpha-\\beta) = \\\\[4pt] = \\sin \\alpha \\cos \\beta - \\cos \\alpha \\sin \\beta \\\\[14pt] \\cos(\\alpha+\\beta) = \\\\[4pt] = \\cos \\alpha \\cos \\beta - \\sin \\alpha \\sin \\beta \\\\[14pt] \\cos(\\alpha-\\beta) = \\\\[4pt] = \\cos \\alpha \\cos \\beta + \\sin \\alpha \\sin \\beta \\\\[14pt] \\operatorname{tg}(\\alpha+\\beta) = \\\\[4pt] = \\frac{\\operatorname{tg} \\alpha + \\operatorname{tg} \\beta}{1 - \\operatorname{tg} \\alpha \\operatorname{tg} \\beta} \\\\[14pt] \\operatorname{tg}(\\alpha-\\beta) = \\\\[4pt] = \\frac{\\operatorname{tg} \\alpha - \\operatorname{tg} \\beta}{1 + \\operatorname{tg} \\alpha \\operatorname{tg} \\beta} \\\\[14pt] \\operatorname{ctg}(\\alpha+\\beta) = \\\\[4pt] = \\frac{\\operatorname{ctg} \\alpha \\operatorname{ctg} \\beta - 1}{\\operatorname{ctg} \\alpha + \\operatorname{ctg} \\beta} \\\\[14pt] \\operatorname{ctg}(\\alpha-\\beta) = \\\\[4pt] = \\frac{\\operatorname{ctg} \\alpha \\operatorname{ctg} \\beta + 1}{\\operatorname{ctg} \\beta - \\operatorname{ctg} \\alpha} \\end{gathered}',
    description: 'Ikki burchak yig‘indisi yoki ayirmasining funksiyalari.',
  },
  {
    id: 'trig-double',
    topic: 'algebra',
    name: 'Ikkilangan burchak formulalari',
    tex: '\\begin{gathered} \\sin 2\\alpha = 2 \\sin \\alpha \\cos \\alpha \\\\[14pt] \\cos 2\\alpha = \\cos^2\\alpha - \\sin^2\\alpha \\\\[14pt] \\cos 2\\alpha = 2\\cos^2\\alpha - 1 \\\\[14pt] \\cos 2\\alpha = 1 - 2\\sin^2\\alpha \\\\[14pt] \\operatorname{tg} 2\\alpha = \\frac{2\\operatorname{tg} \\alpha}{1 - \\operatorname{tg}^2\\alpha} \\\\[14pt] \\operatorname{ctg} 2\\alpha = \\frac{\\operatorname{ctg}^2\\alpha - 1}{2\\operatorname{ctg} \\alpha} \\end{gathered}',
    description: 'Burchakni ikkilantirganda funksiyalar qanday o‘zgarishi. Kosinus uchun uchta teng yozuv bor, qulayini tanlash mumkin.',
  },
  {
    id: 'trig-sum-to-product',
    topic: 'algebra',
    name: 'Yig‘indi va ayirmani ko‘paytmaga almashtirish formulalari',
    tex: '\\begin{gathered} \\sin \\alpha + \\sin \\beta = \\\\[4pt] = 2 \\sin\\frac{\\alpha+\\beta}{2} \\cos\\frac{\\alpha-\\beta}{2} \\\\[14pt] \\sin \\alpha - \\sin \\beta = \\\\[4pt] = 2 \\sin\\frac{\\alpha-\\beta}{2} \\cos\\frac{\\alpha+\\beta}{2} \\\\[14pt] \\cos \\alpha + \\cos \\beta = \\\\[4pt] = 2 \\cos\\frac{\\alpha+\\beta}{2} \\cos\\frac{\\alpha-\\beta}{2} \\\\[14pt] \\cos \\alpha - \\cos \\beta = \\\\[4pt] = -2 \\sin\\frac{\\alpha+\\beta}{2} \\sin\\frac{\\alpha-\\beta}{2} \\\\[14pt] \\operatorname{tg} \\alpha + \\operatorname{tg} \\beta = \\\\[4pt] = \\frac{\\sin(\\alpha+\\beta)}{\\cos \\alpha \\cos \\beta} \\\\[14pt] \\operatorname{tg} \\alpha - \\operatorname{tg} \\beta = \\\\[4pt] = \\frac{\\sin(\\alpha-\\beta)}{\\cos \\alpha \\cos \\beta} \\\\[14pt] \\operatorname{ctg} \\alpha + \\operatorname{ctg} \\beta = \\\\[4pt] = \\frac{\\sin(\\alpha+\\beta)}{\\sin \\alpha \\sin \\beta} \\\\[14pt] \\operatorname{ctg} \\alpha - \\operatorname{ctg} \\beta = \\\\[4pt] = -\\frac{\\sin(\\alpha-\\beta)}{\\sin \\alpha \\sin \\beta} \\end{gathered}',
    description: 'Yig‘indi yoki ayirmani ko‘paytma ko‘rinishiga keltiradi. Ko‘paytma bo‘lsa, ifodani qisqartirish va ko‘paytuvchilarga ajratish oson.',
  },
  {
    id: 'trig-product-to-sum',
    topic: 'algebra',
    name: 'Ko‘paytmani yig‘indiga almashtirish formulalari',
    tex: '\\begin{gathered} \\sin \\alpha \\cos \\beta = \\\\[4pt] = \\frac{1}{2}\\bigl(\\sin(\\alpha+\\beta) \\\\[4pt] {} + \\sin(\\alpha-\\beta)\\bigr) \\\\[14pt] \\cos \\alpha \\cos \\beta = \\\\[4pt] = \\frac{1}{2}\\bigl(\\cos(\\alpha+\\beta) \\\\[4pt] {} + \\cos(\\alpha-\\beta)\\bigr) \\\\[14pt] \\sin \\alpha \\sin \\beta = \\\\[4pt] = \\frac{1}{2}\\bigl(\\cos(\\alpha-\\beta) \\\\[4pt] {} - \\cos(\\alpha+\\beta)\\bigr) \\end{gathered}',
    description: 'Ko‘paytmani yig‘indiga aylantiradi. Bu yig‘indini ko‘paytmaga almashtirish formulalariga teskari amal.',
  },
  {
    id: 'trig-power-reduction',
    topic: 'algebra',
    name: 'Daraja pasaytirish formulalari',
    tex: '\\begin{gathered} \\sin^2\\alpha = \\frac{1 - \\cos 2\\alpha}{2} \\\\[14pt] \\cos^2\\alpha = \\frac{1 + \\cos 2\\alpha}{2} \\\\[14pt] \\operatorname{tg}^2\\alpha = \\frac{1 - \\cos 2\\alpha}{1 + \\cos 2\\alpha} \\\\[14pt] \\operatorname{ctg}^2\\alpha = \\frac{1 + \\cos 2\\alpha}{1 - \\cos 2\\alpha} \\end{gathered}',
    description: 'Kvadratni ikkilangan burchakli birinchi darajali ifodaga almashtiradi. Ifodani soddalashtirishda qulay.',
  },
  {
    id: 'trig-half-angle',
    topic: 'algebra',
    name: 'Yarim burchak formulalari',
    tex: '\\begin{gathered} \\cos^2\\frac{\\alpha}{2} = \\frac{1 + \\cos \\alpha}{2} \\\\[14pt] \\sin^2\\frac{\\alpha}{2} = \\frac{1 - \\cos \\alpha}{2} \\\\[14pt] \\operatorname{tg}^2\\frac{\\alpha}{2} = \\frac{1 - \\cos \\alpha}{1 + \\cos \\alpha} \\\\[14pt] \\operatorname{ctg}^2\\frac{\\alpha}{2} = \\frac{1 + \\cos \\alpha}{1 - \\cos \\alpha} \\\\[14pt] \\operatorname{tg}\\frac{\\alpha}{2} = \\frac{\\sin \\alpha}{1 + \\cos \\alpha} \\\\[14pt] \\operatorname{tg}\\frac{\\alpha}{2} = \\frac{1 - \\cos \\alpha}{\\sin \\alpha} \\\\[14pt] \\operatorname{ctg}\\frac{\\alpha}{2} = \\frac{\\sin \\alpha}{1 - \\cos \\alpha} \\\\[14pt] \\operatorname{ctg}\\frac{\\alpha}{2} = \\frac{1 + \\cos \\alpha}{\\sin \\alpha} \\end{gathered}',
    description: 'α/2 burchakning funksiyalarini α ning sinusi va kosinusi orqali ifodalaydi.',
  },
  {
    id: 'trig-via-tg-half',
    topic: 'algebra',
    name: 'sinα, cosα, tgα larni tg(α/2) orqali ifodalash formulalari',
    tex: '\\begin{gathered} \\sin \\alpha = \\frac{2t}{1 + t^2} \\\\[14pt] \\cos \\alpha = \\frac{1 - t^2}{1 + t^2} \\\\[14pt] \\operatorname{tg} \\alpha = \\frac{2t}{1 - t^2} \\end{gathered}',
    description: 'Sinus, kosinus va tangensni bitta o‘zgaruvchi t = tg(α/2) orqali ifodalaydi.',
    legend: [['t', 'α/2 burchakning tangensi']],
  },
  {
    id: 'quad-func-def',
    topic: 'algebra',
    name: 'Kvadrat funksiya',
    tex: 'y = ax^2 + bx + c,\\; a \\neq 0',
    description: 'Grafigi parabola. a > 0 bo‘lsa tarmoqlari yuqoriga, a < 0 bo‘lsa pastga qaragan.',
  },
  {
    id: 'quad-func-vertex',
    topic: 'algebra',
    name: 'Parabola uchi',
    tex: '\\begin{gathered} D = b^2 - 4ac \\\\[14pt] x_0 = -\\frac{b}{2a} \\\\[14pt] y_0 = ax_0^2 + bx_0 + c = -\\frac{D}{4a} \\end{gathered}',
    description: 'Uchdan o‘tuvchi vertikal to‘g‘ri chiziq x = x₀ — simmetriya o‘qi. Oy o‘qi bilan kesishish nuqtasi (0; c).',
    legend: [['(x_0; y_0)', 'parabola uchi']],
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
