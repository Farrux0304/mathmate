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
  {
    id: 'frac-basic',
    topic: 'algebra',
    name: 'Kasrning asosiy xossasi',
    tex: '\\frac{a}{b} = \\frac{a \\cdot k}{b \\cdot k} = \\frac{a : k}{b : k}',
    description: 'Surat va maxrajni nolga teng bo‘lmagan bir xil songa ko‘paytirsa yoki bo‘lsa, kasrning qiymati o‘zgarmaydi. Qisqartirish va umumiy maxrajga keltirish shunga asoslanadi.',
    legend: [
      ['b', 'maxraj, b ≠ 0'],
      ['k', 'noldan farqli son'],
    ],
  },
  {
    id: 'frac-add',
    topic: 'algebra',
    name: 'Kasrlarni qo‘shish va ayirish',
    tex: '\\begin{gathered} \\frac{a}{b} \\pm \\frac{c}{d} = \\frac{ad \\pm bc}{bd} \\\\[14pt] \\frac{a}{m} \\pm \\frac{c}{m} = \\frac{a \\pm c}{m} \\end{gathered}',
    description: 'Maxrajlar har xil bo‘lsa, avval umumiy maxrajga keltiriladi. Maxrajlar bir xil bo‘lsa, faqat suratlar qo‘shiladi yoki ayriladi.',
    legend: [['b, d, m', 'maxrajlar, nolga teng emas']],
  },
  {
    id: 'frac-muldiv',
    topic: 'algebra',
    name: 'Kasrlarni ko‘paytirish va bo‘lish',
    tex: '\\begin{gathered} \\frac{a}{b} \\cdot \\frac{c}{d} = \\frac{ac}{bd} \\\\[14pt] \\frac{a}{b} : \\frac{c}{d} = \\frac{a}{b} \\cdot \\frac{d}{c} = \\frac{ad}{bc} \\end{gathered}',
    description: 'Ko‘paytirishda suratlar va maxrajlar alohida ko‘paytiriladi. Bo‘lishda ikkinchi kasr to‘ntarilib, ko‘paytiriladi.',
    legend: [['b, c, d', 'nolga teng emas']],
  },
  {
    id: 'percent-of',
    topic: 'algebra',
    name: 'Sonning foizi',
    tex: '\\begin{gathered} A \\text{ sonning } p\\% \\text{ i} = \\frac{p}{100} \\cdot A \\\\[14pt] p = \\frac{\\text{qism}}{A} \\cdot 100\\% \\end{gathered}',
    description: 'A sonning p foizini topish uchun A ni p/100 ga ko‘paytiriladi. Qism butunning necha foizi ekanini topish uchun qismni butunga bo‘lib, 100 ga ko‘paytiriladi.',
    legend: [
      ['A', 'butun (100% ga teng son)'],
      ['p', 'foiz'],
    ],
  },
  {
    id: 'percent-change',
    topic: 'algebra',
    name: 'Foizga o‘zgarish',
    tex: '\\begin{gathered} \\text{o‘zgarish} = \\\\[4pt] = \\frac{\\text{yangi} - \\text{eski}}{\\text{eski}} \\cdot 100\\% \\\\[14pt] \\text{yangi} = \\text{eski} \\cdot \\left(1 \\pm \\frac{p}{100}\\right) \\end{gathered}',
    description: 'O‘zgarish doim eski qiymatga nisbatan hisoblanadi. Ketma-ket o‘zgarishlarda foizlar qo‘shilmaydi, koeffitsientlar ko‘paytiriladi.',
    legend: [['p', 'o‘zgarish foizi (+ oshish, − kamayish)']],
  },
  {
    id: 'proportion',
    topic: 'algebra',
    name: 'Proporsiyaning asosiy xossasi',
    tex: '\\frac{a}{b} = \\frac{c}{d} \\;\\Longleftrightarrow\\; ad = bc',
    description: 'Proporsiyada o‘rtadagi hadlar ko‘paytmasi chetdagi hadlar ko‘paytmasiga teng (b ≠ 0, d ≠ 0). Noma’lum hadni topishda ishlatiladi.',
  },
  {
    id: 'gcd-lcm',
    topic: 'algebra',
    name: 'EKUB va EKUK bog‘lanishi',
    tex: '\\begin{gathered} \\operatorname{EKUB}(a, b) \\\\[4pt] {} \\cdot \\operatorname{EKUK}(a, b) = a \\cdot b \\end{gathered}',
    description: 'Ikki natural son ko‘paytmasi ularning EKUB i va EKUK i ko‘paytmasiga teng. Birini bilsangiz, ikkinchisini topasiz.',
    legend: [
      ['EKUB', 'eng katta umumiy bo‘luvchi'],
      ['EKUK', 'eng kichik umumiy karrali'],
    ],
  },
  {
    id: 'pow-props',
    topic: 'algebra',
    name: 'Daraja xossalari',
    tex: '\\begin{gathered} a^m \\cdot a^n = a^{m+n} \\\\[14pt] \\frac{a^m}{a^n} = a^{m-n} \\\\[14pt] (a^m)^n = a^{mn} \\\\[14pt] (ab)^n = a^n b^n \\\\[14pt] \\left(\\frac{a}{b}\\right)^n = \\frac{a^n}{b^n} \\end{gathered}',
    description: 'Asoslari bir xil darajalar ko‘paytirilganda ko‘rsatkichlar qo‘shiladi, bo‘linganda ayiriladi, darajaga ko‘tarilganda ko‘paytiriladi. Bo‘lishda asos nolga teng bo‘lmasligi kerak.',
  },
  {
    id: 'pow-special',
    topic: 'algebra',
    name: 'Nol, manfiy va kasr ko‘rsatkichli daraja',
    tex: '\\begin{gathered} a^0 = 1 \\quad (a \\neq 0) \\\\[14pt] a^{-n} = \\frac{1}{a^n} \\\\[14pt] a^{m/n} = \\sqrt[n]{a^m} \\quad (a > 0) \\end{gathered}',
    description: 'Manfiy ko‘rsatkich sonni teskarisiga o‘tkazadi. Kasr ko‘rsatkichli daraja ildiz orqali yoziladi: maxraj ildiz darajasi, surat esa ildiz ostidagi daraja.',
  },
  {
    id: 'root-props',
    topic: 'algebra',
    name: 'Ildiz xossalari',
    tex: '\\begin{gathered} \\sqrt{ab} = \\sqrt{a}\\,\\sqrt{b} \\quad \\sqrt{\\frac{a}{b}} = \\frac{\\sqrt{a}}{\\sqrt{b}} \\\\[14pt] \\left(\\sqrt{a}\\right)^2 = a \\quad \\sqrt{a^2} = |a| \\\\[14pt] \\sqrt[n]{a} = a^{1/n} \\end{gathered}',
    description: 'Birinchi qator uchun a ≥ 0, b ≥ 0 (bo‘linishda b > 0). Eng ko‘p xato: √(x²) = x deb yozish. To‘g‘risi √(x²) = |x|.',
  },
  {
    id: 'root-rationalize',
    topic: 'algebra',
    name: 'Maxrajni irratsionallikdan qutqarish',
    tex: '\\begin{gathered} \\frac{1}{\\sqrt{a}} = \\frac{\\sqrt{a}}{a} \\\\[14pt] \\frac{1}{\\sqrt{a} + \\sqrt{b}} = \\frac{\\sqrt{a} - \\sqrt{b}}{a - b} \\\\[14pt] \\frac{1}{\\sqrt{a} - \\sqrt{b}} = \\frac{\\sqrt{a} + \\sqrt{b}}{a - b} \\end{gathered}',
    description: 'Surat va maxrajni maxrajga qo‘shma ifodaga ko‘paytirsangiz, maxrajda ildiz qolmaydi (kvadratlar ayirmasi formulasi).',
    legend: [['a, b', 'a > 0, b ≥ 0, a ≠ b']],
  },
  {
    id: 'cube-expand',
    topic: 'algebra',
    name: 'Yig‘indi va ayirmaning kubi',
    tex: '\\begin{gathered} (a + b)^3 = \\\\[4pt] = a^3 + 3a^2 b + 3ab^2 + b^3 \\\\[14pt] (a - b)^3 = \\\\[4pt] = a^3 - 3a^2 b + 3ab^2 - b^3 \\end{gathered}',
    description: 'Qisqa ko‘paytirish formulalari. Ayirma kubida ishoralar navbatma-navbat almashadi.',
  },
  {
    id: 'cubes-factor',
    topic: 'algebra',
    name: 'Kublar yig‘indisi va ayirmasi',
    tex: '\\begin{gathered} a^3 + b^3 = \\\\[4pt] = (a + b)(a^2 - ab + b^2) \\\\[14pt] a^3 - b^3 = \\\\[4pt] = (a - b)(a^2 + ab + b^2) \\end{gathered}',
    description: 'Ikkinchi qavs to‘liqsiz kvadrat deyiladi: o‘rtadagi had 2ab emas, ab bo‘ladi.',
  },
  {
    id: 'trinomial-square',
    topic: 'algebra',
    name: 'Uch had yig‘indisining kvadrati',
    tex: '\\begin{gathered} (a + b + c)^2 = \\\\[4pt] = a^2 + b^2 + c^2 \\\\[4pt] {} + 2ab + 2ac + 2bc \\end{gathered}',
    description: 'Har bir hadning kvadrati va barcha juft hadlar ikkilangan ko‘paytmasi yig‘iladi.',
  },
  {
    id: 'linear-eq',
    topic: 'algebra',
    name: 'Chiziqli tenglama',
    tex: '\\begin{gathered} ax + b = 0 \\;\\Longrightarrow \\\\[4pt] x = -\\frac{b}{a} \\quad (a \\neq 0) \\end{gathered}',
    description: 'Noma’lumli had bir tomonga, sonlar ikkinchi tomonga o‘tkaziladi, keyin koeffitsientga bo‘linadi. a = 0 bo‘lsa, ildiz yo‘q yoki cheksiz ko‘p.',
  },
  {
    id: 'quad-even-b',
    topic: 'algebra',
    name: 'Ikkinchi koeffitsient juft bo‘lganda',
    tex: '\\begin{gathered} b = 2k \\\\[14pt] D_1 = k^2 - ac \\\\[14pt] x_{1,2} = \\frac{-k \\pm \\sqrt{D_1}}{a} \\end{gathered}',
    description: 'ax² + 2kx + c = 0 tenglama uchun qisqartirilgan formula. Sonlar kichikroq bo‘lgani uchun hisoblash osonlashadi. D = 4D₁.',
  },
  {
    id: 'vieta',
    topic: 'algebra',
    name: 'Viyet teoremasi',
    tex: '\\begin{gathered} x_1 + x_2 = -\\frac{b}{a} \\\\[14pt] x_1 x_2 = \\frac{c}{a} \\\\[14pt] x^2 + px + q = 0: \\\\[4pt] x_1 + x_2 = -p, \\;\\; x_1 x_2 = q \\end{gathered}',
    description: 'ax² + bx + c = 0 tenglamaning ildizlari yig‘indisi va ko‘paytmasi koeffitsientlar orqali ifodalanadi. Teskarisi ham to‘g‘ri: yig‘indisi va ko‘paytmasi berilgan ikki sonni tenglamadan topish mumkin.',
    legend: [['x_1, x_2', 'tenglamaning ildizlari']],
  },
  {
    id: 'quad-factor',
    topic: 'algebra',
    name: 'Kvadrat uchhadni ko‘paytuvchilarga ajratish',
    tex: '\\begin{gathered} ax^2 + bx + c = \\\\[4pt] = a(x - x_1)(x - x_2) \\end{gathered}',
    description: 'x₁ va x₂ — uchhadning ildizlari (D ≥ 0). D < 0 bo‘lsa, haqiqiy sonlarda ajralmaydi. D = 0 bo‘lsa, x₁ = x₂ va uchhad a(x − x₁)² ga teng.',
  },
  {
    id: 'system-cramer',
    topic: 'algebra',
    name: 'Ikki noma’lumli sistema (formula bilan)',
    tex: '\\begin{gathered} \\begin{cases} a_1 x + b_1 y = c_1 \\\\ a_2 x + b_2 y = c_2 \\end{cases} \\\\[14pt] x = \\frac{c_1 b_2 - c_2 b_1}{a_1 b_2 - a_2 b_1} \\\\[14pt] y = \\frac{a_1 c_2 - a_2 c_1}{a_1 b_2 - a_2 b_1} \\end{gathered}',
    description: 'Maxraj a₁b₂ − a₂b₁ ≠ 0 bo‘lsa sistemaning bitta yechimi bor. Maxraj nol bo‘lsa, yechim yo‘q yoki cheksiz ko‘p.',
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
