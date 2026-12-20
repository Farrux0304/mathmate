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
          formulas: ['quadratic-roots'],
        },
        {
          id: 'kvadrat-tengsizlik',
          title: 'Kvadrat tengsizlik',
          kind: 'topic',
          tools: ['solver', 'graph'],
          formulas: ['quadratic-roots'],
        },
        { id: 'trigonometrik-ayniyatlar', title: 'Trigonometrik ayniyatlar', kind: 'topic' },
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
