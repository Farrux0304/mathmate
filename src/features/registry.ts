import type { ComponentType, SVGProps } from 'react';
import { CalculatorIcon, GraphIcon, SearchIcon } from '../components/icons';
import { Calculator } from './calculator/Calculator';
import { Graph } from './graph/Graph';

/**
 * Pastki menyu bo'limlari: Qidiruv, Kalkulyator, Grafik.
 * Tenglama va tengsizlik yechuvchi qidiruvdan, bosh sahifadan yoki mavzular ichidan ochiladi.
 */
export type TabId = 'search' | 'calculator' | 'graph';

export interface TabDef {
  id: TabId;
  /** Pastki menyudagi qisqa nom */
  label: string;
  /** Sarlavhadagi to'liqroq nom */
  title: string;
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
  /** Qidiruv bo'limi o'z navigatsiyasi bilan App.tsx da chiziladi */
  Component?: ComponentType;
  /** true — bo'lim ekranga to'liq sig'adi, sahifa scroll bo'lmaydi */
  fitScreen?: boolean;
}

export const TABS: TabDef[] = [
  { id: 'search', label: 'Qidiruv', title: 'Qidiruv', Icon: SearchIcon },
  { id: 'calculator', label: 'Kalkulyator', title: 'Ilmiy kalkulyator', Icon: CalculatorIcon, Component: Calculator, fitScreen: true },
  { id: 'graph', label: 'Grafik', title: 'Funksiya grafigi', Icon: GraphIcon, Component: Graph },
];
