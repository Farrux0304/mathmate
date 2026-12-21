import type { ComponentType, SVGProps } from 'react';
import { BookIcon, CalculatorIcon, GraphIcon } from '../components/icons';
import { Calculator } from './calculator/Calculator';
import { Graph } from './graph/Graph';

/**
 * Pastki menyu bo'limlari: Fanlar, Kalkulyator, Grafik.
 * Yechim, Geometriya, Fizika va Formulalar hisoblagichlari menyuda emas —
 * ular mavzular ichidan ochiladi (src/content/*.ts dagi `tools` maydoni).
 */
export type TabId = 'subjects' | 'calculator' | 'graph';

export interface TabDef {
  id: TabId;
  /** Pastki menyudagi qisqa nom */
  label: string;
  /** Sarlavhadagi to'liqroq nom */
  title: string;
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
  /** Fanlar bo'limi o'z navigatsiyasi bilan App.tsx da chiziladi */
  Component?: ComponentType;
  /** true — bo'lim ekranga to'liq sig'adi, sahifa scroll bo'lmaydi */
  fitScreen?: boolean;
}

export const TABS: TabDef[] = [
  { id: 'subjects', label: 'Fanlar', title: 'Fanlar', Icon: BookIcon },
  { id: 'calculator', label: 'Kalkulyator', title: 'Ilmiy kalkulyator', Icon: CalculatorIcon, Component: Calculator, fitScreen: true },
  { id: 'graph', label: 'Grafik', title: 'Funksiya grafigi', Icon: GraphIcon, Component: Graph },
];
