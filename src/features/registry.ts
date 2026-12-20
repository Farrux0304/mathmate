import type { ComponentType, SVGProps } from 'react';
import { AtomIcon, BookIcon, CalculatorIcon, GraphIcon, ShapesIcon, StepsIcon } from '../components/icons';
import { Calculator } from './calculator/Calculator';
import { Solver } from './solver/Solver';
import { Graph } from './graph/Graph';
import { Geometry } from './geometry/Geometry';
import { Physics } from './physics/Physics';
import { Formulas } from './formulas/Formulas';

/**
 * Ilova bo'limlari ro'yxati.
 * Yangi bo'lim (masalan, "Grafik", "Geometriya", "Fizika") qo'shish uchun:
 *   1) src/features/<nomi>/ papkasida komponent yarating;
 *   2) shu ro'yxatga bitta yozuv qo'shing — pastki navigatsiya avtomatik yangilanadi.
 */
export interface FeatureDef {
  id: string;
  /** Pastki menyudagi qisqa nom */
  label: string;
  /** Sarlavhadagi to'liqroq nom */
  title: string;
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
  Component: ComponentType;
}

export const FEATURES: FeatureDef[] = [
  {
    id: 'calculator',
    label: 'Kalkulyator',
    title: 'Ilmiy kalkulyator',
    Icon: CalculatorIcon,
    Component: Calculator,
  },
  {
    id: 'solver',
    label: 'Yechim',
    title: 'Qadamma-qadam yechim',
    Icon: StepsIcon,
    Component: Solver,
  },
  {
    id: 'graph',
    label: 'Grafik',
    title: 'Funksiya grafigi',
    Icon: GraphIcon,
    Component: Graph,
  },
  {
    id: 'geometry',
    label: 'Geometriya',
    title: 'Shakllar: yuza va perimetr',
    Icon: ShapesIcon,
    Component: Geometry,
  },
  {
    id: 'physics',
    label: 'Fizika',
    title: 'Fizika masalalari',
    Icon: AtomIcon,
    Component: Physics,
  },
  {
    id: 'formulas',
    label: 'Formulalar',
    title: 'Asosiy formulalar',
    Icon: BookIcon,
    Component: Formulas,
  },
];
