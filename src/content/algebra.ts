import type { Subject } from './types';

export const algebra: Subject = {
  id: 'algebra',
  title: 'Algebra',
  description: 'Funksiyalar, tenglamalar, logarifm va trigonometriya',
  chapters: [
    {
      id: 'takrorlash',
      title: 'Takrorlash',
      topics: [
        {
          id: 'kvadrat-funksiya',
          title: 'Kvadrat funksiya',
          kind: 'topic',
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
              note: 'Faqat faktlarni tekshirish uchun ishlatildi. Matn o‘zimiz yozgan, manbadan ko‘chirilmagan. Atamalar va tartib maktab darsligiga moslab tekshirilgan.',
            },
          ],
        },
        {
          id: 'kvadrat-tengsizlik',
          title: 'Kvadrat tengsizlik',
          kind: 'topic',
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
        { id: 'progressiyalar', title: 'Arifmetik va geometrik progressiyalar', kind: 'topic' },
      ],
    },
    {
      id: 'funksiyalar',
      title: '1-bob. Funksiyalar',
      topics: [
        { id: 'funksiya-berilishi', title: 'Funksiya. Funksiyaning berilish usullari', kind: 'topic', tools: ['graph'] },
        {
          id: 'aniqlanish-sohasi',
          title: 'Funksiyaning aniqlanish sohasi va qiymatlar to‘plami',
          kind: 'topic',
          tools: ['graph'],
        },
        { id: 'arifmetik-amallar', title: 'Funksiyalar ustida arifmetik amallar', kind: 'topic', tools: ['graph'] },
        { id: 'murakkab-funksiyalar', title: 'Murakkab, teskari, davriy funksiyalar', kind: 'topic', tools: ['graph'] },
        { id: 'funksiya-xossalari', title: 'Funksiya xossalari', kind: 'topic', tools: ['graph'] },
        {
          id: 'grafik-almashtirishlar',
          title: 'Funksiya grafigi ustida sodda almashtirishlar',
          kind: 'topic',
          tools: ['graph'],
        },
        {
          id: 'modellashtirish',
          title: 'Chiziqli va kvadratik modellashtirishlar',
          kind: 'topic',
          tools: ['graph', 'solver'],
        },
        { id: 'funksiyalar-loyiha', title: 'Loyiha ishi', kind: 'project' },
      ],
    },
    {
      id: 'ratsional',
      title: '2-bob. Ratsional tenglamalar va tengsizliklar. Irratsional tenglamalar',
      topics: [
        { id: 'ratsional-tenglamalar', title: 'Ratsional tenglamalar', kind: 'topic', tools: ['solver'] },
        { id: 'ratsional-sistema', title: 'Ratsional tenglamalar sistemasi', kind: 'topic' },
        { id: 'ratsional-tengsizliklar', title: 'Ratsional tengsizliklar', kind: 'topic' },
        { id: 'ratsional-tengsizlik-sistema', title: 'Ratsional tengsizliklar sistemasi', kind: 'topic' },
        { id: 'irratsional-tenglamalar', title: 'Irratsional tenglamalar', kind: 'topic' },
        { id: 'irratsional-sistema', title: 'Irratsional tenglamalar sistemasi', kind: 'topic' },
      ],
    },
    {
      id: 'korsatkichli-logarifmik',
      title: '3-bob. Ko‘rsatkichli va logarifmik funksiyalar',
      topics: [
        { id: 'korsatkichli-funksiya', title: 'Ko‘rsatkichli funksiya', kind: 'topic', tools: ['graph'] },
        { id: 'korsatkichli-tenglamalar', title: 'Ko‘rsatkichli tenglamalar', kind: 'topic' },
        { id: 'korsatkichli-tengsizliklar', title: 'Ko‘rsatkichli tengsizliklar', kind: 'topic' },
        {
          id: 'logarifmik-funksiya',
          title: 'Logarifm tushunchasi. Logarifmik funksiya',
          kind: 'topic',
          tools: ['graph'],
        },
        { id: 'logarifmik-almashtirish', title: 'Logarifmik ifodalarni ayniy almashtirish', kind: 'topic' },
        { id: 'logarifmik-tenglamalar', title: 'Logarifmik tenglamalar', kind: 'topic' },
        {
          id: 'korsatkichli-logarifmik-sistema',
          title: 'Ko‘rsatkichli va logarifmik tenglamalar sistemasi',
          kind: 'topic',
        },
        { id: 'logarifmik-tengsizliklar', title: 'Logarifmik tengsizliklar', kind: 'topic' },
        {
          id: 'korsatkichli-logarifmik-tatbiq',
          title: 'Ko‘rsatkichli va logarifmik funksiyalarning tatbiqi',
          kind: 'topic',
          tools: ['graph'],
        },
      ],
    },
    {
      id: 'trigonometrik-funksiyalar',
      title: '4-bob. Trigonometrik funksiyalar',
      topics: [
        {
          id: 'trigonometrik-funksiyalar',
          title: 'Trigonometrik funksiyalar. Davriy jarayonlar',
          kind: 'topic',
          tools: ['graph'],
        },
        {
          id: 'teskari-trigonometrik',
          title: 'Teskari trigonometrik funksiyalar',
          kind: 'topic',
          tools: ['graph'],
        },
        { id: 'trigonometriya-loyiha', title: 'Loyiha ishi', kind: 'project' },
      ],
    },
    {
      id: 'trigonometrik-tenglamalar',
      title: '5-bob. Trigonometrik tenglamalar va tengsizliklar',
      topics: [
        { id: 'trigonometrik-tenglamalar', title: 'Trigonometrik tenglamalar', kind: 'topic' },
        {
          id: 'trigonometrik-usullar',
          title: 'Ba’zi trigonometrik tenglamalarni yechish usullari',
          kind: 'topic',
        },
        { id: 'trigonometrik-tengsizliklar', title: 'Trigonometrik tengsizliklar', kind: 'topic' },
      ],
    },
    {
      id: 'ehtimollik',
      title: '6-bob. Ehtimolliklar nazariyasi',
      topics: [
        { id: 'tasodifiy-hodisalar', title: 'Tasodifiy hodisalar', kind: 'topic' },
        { id: 'ehtimollik-tariflari', title: 'Ehtimollik ta’riflari', kind: 'topic' },
      ],
    },
    {
      id: 'yakuniy-takrorlash',
      title: 'Takrorlash',
      topics: [{ id: 'yakuniy-takrorlash', title: 'Yakuniy takrorlash', kind: 'problems' }],
    },
  ],
};
