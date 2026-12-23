export type CalculatorId = 'calculator' | 'graph' | 'solver';

export interface CalculatorDef {
  id: CalculatorId;
  title: string;
  /** Bosh sahifadagi tezkor tugma uchun qisqa nom */
  short: string;
  keywords: string[];
}

/** Mustaqil ochiladigan hisoblagichlar (qidiruv va bosh sahifa uchun) */
export const CALCULATORS: CalculatorDef[] = [
  { id: 'calculator', title: 'Kalkulyator', short: 'Kalkulyator', keywords: ['kalkulyator', 'hisoblash'] },
  { id: 'graph', title: 'Grafik chizgich', short: 'Grafik', keywords: ['grafik', 'chizish'] },
  {
    id: 'solver',
    title: 'Tenglama va tengsizlik yechuvchi',
    short: 'Yechuvchi',
    keywords: ['tenglama', 'yechish', 'yechuvchi', 'tengsizlik'],
  },
];
