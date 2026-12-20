import type { Subject } from './types';

export const geometry: Subject = {
  id: 'geometry',
  title: 'Geometriya',
  description: 'Planimetriyani takrorlash va stereometriya asoslari',
  chapters: [
    {
      id: 'planimetriya',
      title: 'I bob. Planimetriyani tizimli takrorlash',
      topics: [
        {
          id: 'mantiqiy-tuzilish',
          title: 'Geometriyaning mantiqiy tuzilishi',
          kind: 'topic',
          tools: ['geometry'],
          formulas: ['pythagoras', 'triangle-area', 'circle-area'],
        },
        {
          id: 'masala-usullari',
          title: 'Geometrik masalalar va ularni yechish usullari',
          kind: 'topic',
          tools: ['geometry'],
          formulas: ['pythagoras', 'triangle-area', 'circle-area'],
        },
        {
          id: 'planimetriya-mashqlar',
          title: 'Bobni takrorlashga doir amaliy mashqlar',
          kind: 'problems',
          tools: ['geometry'],
        },
      ],
    },
    {
      id: 'stereometriyaga-kirish',
      title: 'II bob. Stereometriyaga kirish',
      topics: [
        { id: 'asosiy-tushunchalar', title: 'Stereometriyaning asosiy tushunchalari', kind: 'topic' },
        { id: 'fazoda-chiziq-tekislik', title: 'Fazoda to‘g‘ri chiziqlar va tekisliklar', kind: 'topic' },
        { id: 'kopyoqlar', title: 'Fazoviy geometrik shakllar. Ko‘pyoqlar', kind: 'topic' },
        { id: 'kopyoq-modeli', title: 'Ko‘pyoqlarni tasvirlash va modelini yasash', kind: 'topic' },
        { id: 'kopyoq-kesimlari', title: 'Ko‘pyoqlarning sodda kesimlarini yasash', kind: 'topic' },
        { id: 'stereometriya-loyiha', title: 'Loyiha ishi bo‘yicha mashg‘ulot', kind: 'project' },
        { id: 'stereometriya-mashqlar', title: 'Bobni takrorlashga doir amaliy mashqlar', kind: 'problems' },
      ],
    },
    {
      id: 'parallellik',
      title: 'III bob. Fazoda to‘g‘ri chiziq va tekisliklarning parallelligi',
      topics: [
        { id: 'chiziqlar-joylashuvi', title: 'Fazoda to‘g‘ri chiziqlarning o‘zaro joylashuvi', kind: 'topic' },
        { id: 'ayqash-chiziqlar', title: 'Ayqash to‘g‘ri chiziqlar', kind: 'topic' },
        {
          id: 'chiziq-tekislik-joylashuvi',
          title: 'Fazoda to‘g‘ri chiziq va tekisliklarning o‘zaro joylashuvi',
          kind: 'topic',
        },
        { id: 'tekisliklar-joylashuvi', title: 'Fazoda tekisliklarning o‘zaro joylashuvi', kind: 'topic' },
        { id: 'parallel-proyeksiya', title: 'Fazoda parallel proyeksiyalash', kind: 'topic' },
        { id: 'parallellik-mashqlar', title: 'Bobni takrorlashga doir amaliy mashqlar', kind: 'problems' },
      ],
    },
    {
      id: 'perpendikulyarlik',
      title: 'IV bob. Fazoda to‘g‘ri chiziq va tekisliklarning perpendikulyarligi',
      topics: [
        {
          id: 'perpendikulyar-chiziq-tekislik',
          title: 'Fazoda perpendikulyar to‘g‘ri chiziq va tekisliklar',
          kind: 'topic',
        },
        { id: 'perpendikulyar-ogma', title: 'Fazoda perpendikulyar, og‘ma va masofa', kind: 'topic' },
        { id: 'uch-perpendikulyar', title: 'Uch perpendikulyar haqidagi teorema', kind: 'topic' },
        { id: 'tekisliklar-perpendikulyarligi', title: 'Fazoda tekisliklarning perpendikulyarligi', kind: 'topic' },
        {
          id: 'ortogonal-proyeksiya',
          title: 'Fazoda ortogonal proyeksiya va undan texnikada foydalanish',
          kind: 'topic',
        },
        { id: 'perpendikulyarlik-mashqlar', title: 'Bobni takrorlashga doir amaliy mashqlar', kind: 'problems' },
      ],
    },
    {
      id: 'takrorlash',
      title: 'V bob. Takrorlash',
      topics: [
        { id: 'takrorlash-masalalar', title: 'Takrorlashga doir masalalar', kind: 'problems', tools: ['geometry'] },
        {
          id: 'asosiy-malumotlar',
          title: 'Geometriyaga oid asosiy ma’lumotlar',
          kind: 'topic',
          formulas: ['pythagoras', 'triangle-area', 'circle-area'],
        },
      ],
    },
  ],
};
