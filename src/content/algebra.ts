import type { Topic } from './types';

/** Algebra mavzulari — yassi ro'yxat; bo'limi `category` da ko'rsatiladi */
export const algebraTopics: Topic[] = [
  {
    id: 'kvadrat-funksiya',
    title: 'Kvadrat funksiya',
    kind: 'topic',
    category: 'funksiyalar',
    addedAt: '2026-12-21',
    keywords: [
      'parabola',
      'parabola uchi',
      'uch',
      'tarmoq',
      'simmetriya o‘qi',
      'nollari',
      'funksiya nollari',
      'diskriminant',
      'eng katta qiymat',
      'eng kichik qiymat',
      'qiymatlar to‘plami',
      'o‘suvchi',
      'kamayuvchi',
      'kvadrat uchhad',
      'grafik chizish',
    ],
    tools: ['solver', 'graph'],
    formulas: ['quad-func-def', 'quad-func-vertex', 'quadratic-roots'],
    verified: true,
    theory: [
      'Aniqlanish sohasi D(y) = (−∞; ∞). Nollari ax² + bx + c = 0 tenglamadan topiladi: D > 0 bo‘lsa ikkita, D = 0 bo‘lsa bitta, D < 0 bo‘lsa nol yo‘q.',
      'Grafik chizish: ① tarmoqlar yo‘nalishi (a ning ishorasi); ② uch (x₀; y₀); ③ nollar, ular bo‘lmasa (0; c) va unga simmetrik (2x₀; c) nuqta; ④ nuqtalarni silliq egri chiziq bilan tutashtirish.',
    ],
    theoryTable: {
      caption: 'Kvadrat funksiya xossalari',
      head: ['', 'a > 0', 'a < 0'],
      rows: [
        ['Tarmoqlari', 'yuqoriga', 'pastga'],
        ['Eng kichik / eng katta qiymat', 'eng kichik qiymat y₀ (eng kattasi yo‘q)', 'eng katta qiymat y₀ (eng kichigi yo‘q)'],
        ['Qiymatlar to‘plami E(y)', '[y₀; ∞)', '(−∞; y₀]'],
        ['Kamayuvchi', '(−∞; x₀]', '[x₀; ∞)'],
        ['O‘suvchi', '[x₀; ∞)', '(−∞; x₀]'],
      ],
    },
    examples: [
      {
        problem: 'y = x² − 4x + 3',
        answer:
          'tarmoqlar yuqoriga; uch (2; −1); nollari 1 va 3; Oy bilan (0; 3); E(y) = [−1; ∞); (−∞; 2] da kamayuvchi, [2; ∞) da o‘suvchi',
      },
      {
        problem: 'y = −x² + 2x + 3',
        answer:
          'tarmoqlar pastga; uch (1; 4); nollari −1 va 3; Oy bilan (0; 3); E(y) = (−∞; 4]; (−∞; 1] da o‘suvchi, [1; ∞) da kamayuvchi',
      },
      {
        problem: 'y = x² + 2x + 2',
        answer:
          'tarmoqlar yuqoriga; uch (−1; 1); D = −4, nollari yo‘q; Oy bilan (0; 2); E(y) = [1; ∞); (−∞; −1] da kamayuvchi, [−1; ∞) da o‘suvchi',
      },
      {
        problem: 'y = x² − 6x + 9',
        answer:
          'tarmoqlar yuqoriga; uch (3; 0); D = 0, bitta nol x = 3; Oy bilan (0; 9); E(y) = [0; ∞); (−∞; 3] da kamayuvchi, [3; ∞) da o‘suvchi',
      },
    ],
    sources: [
      {
        title: 'OpenStax Algebra and Trigonometry 2e, 5.1 Quadratic Functions',
        url: 'https://openstax.org/books/algebra-and-trigonometry-2e/pages/5-1-quadratic-functions',
        note: 'Faqat faktlarni tekshirish uchun ishlatildi. Matn o‘zimiz yozgan, manbadan ko‘chirilmagan.',
      },
    ],
  },
  {
    id: 'kvadrat-tengsizlik',
    title: 'Kvadrat tengsizlik',
    kind: 'topic',
    category: 'tengsizliklar',
    addedAt: '2026-12-21',
    keywords: [
      'tengsizlik',
      'kvadrat uchhad',
      'oraliqlar usuli',
      'intervallar usuli',
      'diskriminant',
      'yechim yo‘q',
      'parabola',
      'ishora',
    ],
    tools: ['solver', 'graph'],
    formulas: ['quadratic-roots'],
    verified: true,
    theory: [
      'Yechish tartibi: ① hamma hadlarni chapga o‘tkazib, o‘ng tomonni 0 qil; ② a manfiy bo‘lsa, ikki tomonni −1 ga ko‘paytir va tengsizlik belgisini teskarisiga almashtir; ③ ax² + bx + c = 0 tenglamaning ildizlarini top; ④ ildizlarni son o‘qiga qo‘y; ⑤ parabolaning tarmoqlari yuqoriga qaraganda ildizlardan tashqarida ifoda musbat, ichida manfiy bo‘lishini ishlat; ⑥ javobni yoz: < yoki > bo‘lsa chegara nuqtalar kiritilmaydi (yumaloq qavs), ≤ yoki ≥ bo‘lsa kiritiladi (kvadrat qavs).',
      'Eng ko‘p uchraydigan xato: manfiy songa ko‘paytirganda tengsizlik belgisini o‘zgartirishni unutish.',
    ],
    theoryTable: {
      caption: 'Holatlar jadvali (a > 0 uchun)',
      head: ['Diskriminant', 'ax² + bx + c > 0', 'ax² + bx + c < 0'],
      rows: [
        ['D > 0', 'x < x₁ yoki x > x₂', 'x₁ < x < x₂'],
        ['D = 0', 'x ≠ x₁', 'yechim yo‘q (x ∈ ∅)'],
        ['D < 0', 'barcha haqiqiy sonlar', 'yechim yo‘q (x ∈ ∅)'],
      ],
    },
    examples: [
      { problem: 'x² − 5x + 6 > 0', answer: '(−∞; 2) ∪ (3; ∞)' },
      { problem: 'x² − 4x − 5 ≤ 0', answer: '[−1; 5]' },
      { problem: '−x² + 2x + 8 ≥ 0', answer: '[−2; 4]' },
      { problem: 'x² + 2x + 5 > 0', answer: 'barcha haqiqiy sonlar' },
      { problem: 'x² − 6x + 9 ≤ 0', answer: 'x = 3' },
    ],
    sources: [
      {
        title: 'OpenStax Intermediate Algebra 2e, 9.8 Solve Quadratic Inequalities',
        url: 'https://openstax.org/books/intermediate-algebra-2e/pages/9-8-solve-quadratic-inequalities',
        note: 'Matn bizning o‘z so‘zlarimiz bilan yozilgan, manbadan ko‘chirilmagan.',
      },
    ],
  },
  {
    id: 'trigonometrik-ayniyatlar',
    title: 'Trigonometrik ayniyatlar',
    kind: 'topic',
    category: 'trigonometriya',
    addedAt: '2026-12-23',
    keywords: [
      'sin',
      'cos',
      'tg',
      'ctg',
      'sinus',
      'kosinus',
      'tangens',
      'kotangens',
      'keltirish formulalari',
      'qo‘shish formulalari',
      'ikkilangan burchak',
      'yarim burchak',
      'daraja pasaytirish',
      'yig‘indini ko‘paytmaga',
      'ko‘paytmani yig‘indiga',
      'ayniyat',
      'qiymatlar jadvali',
      'radian',
      'gradus',
      'chorak ishorasi',
    ],
    tools: ['graph'],
    formulas: [
      'trig-basic',
      'trig-values',
      'trig-parity',
      'trig-reduction',
      'trig-addition',
      'trig-double',
      'trig-sum-to-product',
      'trig-product-to-sum',
      'trig-power-reduction',
      'trig-half-angle',
      'trig-via-tg-half',
    ],
    verified: true,
    theory: [
      'Funksiya ishorasi burchak qaysi chorakda turishiga bog‘liq. I chorakda to‘rttasi ham musbat. II chorakda faqat sinus musbat (kosinus, tangens, kotangens manfiy). III chorakda faqat tangens va kotangens musbat. IV chorakda faqat kosinus musbat.',
      'Keltirish formulalarini eslab qolish qoidasi (qo‘shimcha tushuntirish): ① burchak π/2 yoki 3π/2 dan boshlansa, funksiya nomi almashadi (sin ↔ cos, tg ↔ ctg); π yoki 2π dan boshlansa, nomi o‘zgarmaydi. ② Ishorani aniqlash uchun α ni o‘tkir burchak deb tasavvur qil: berilgan burchak qaysi chorakka tushadi va asl funksiya o‘sha chorakda qanday ishorali bo‘lsa, javobda ham shu ishora qo‘yiladi.',
      'tgα faqat cosα ≠ 0 bo‘lganda, ctgα faqat sinα ≠ 0 bo‘lganda ma’noga ega. Kasrli formulalarda maxraj nolga teng bo‘lmasligi shart.',
    ],
    examples: [
      {
        problem: 'sin 105°',
        answer: 'sin(60° + 45°) = sin60°·cos45° + cos60°·sin45° = (√6 + √2)/4',
      },
      {
        problem: 'sin α = 3/5 va π/2 < α < π bo‘lsa, sin 2α va cos 2α ni toping',
        answer: 'II chorakda cos α = −4/5. sin 2α = 2·(3/5)·(−4/5) = −24/25; cos 2α = 1 − 2·(3/5)² = 7/25',
      },
      {
        problem: 'sin 1230°',
        answer: '1230° = 3·360° + 150°, demak sin 1230° = sin 150° = sin(180° − 30°) = sin 30° = 1/2',
      },
      {
        problem: 'cos(7π/6)',
        answer: '7π/6 = π + π/6: nom o‘zgarmaydi, III chorakda kosinus manfiy. cos(7π/6) = −cos(π/6) = −√3/2',
      },
      {
        problem: 'sin 75° + sin 15°',
        answer: '2·sin45°·cos30° = 2·(√2/2)·(√3/2) = √6/2',
      },
      {
        problem: 'sin 2α / (1 + cos 2α) ni soddalashtiring (cos α ≠ 0)',
        answer: '2 sinα cosα / (2 cos²α) = tg α',
      },
    ],
  },
];
