import type { ComponentType, ReactNode, SVGProps } from 'react';
import {
  AlgebraIcon,
  AtomIcon,
  BulbIcon,
  DotIcon,
  FlaskIcon,
  GraphIcon,
  PencilIcon,
  ShapesIcon,
  StepsIcon,
} from '../../components/icons';
import type { SubjectId, ToolId, TopicKind } from '../../content';
import { Geometry } from '../geometry/Geometry';
import { Graph } from '../graph/Graph';
import { Physics } from '../physics/Physics';
import { Solver } from '../solver/Solver';

type Icon = ComponentType<SVGProps<SVGSVGElement>>;

export const SUBJECT_ICONS: Record<SubjectId, Icon> = {
  algebra: AlgebraIcon,
  geometry: ShapesIcon,
  physics: AtomIcon,
};

export const KIND_ICONS: Record<TopicKind, Icon> = {
  topic: DotIcon,
  problems: PencilIcon,
  lab: FlaskIcon,
  project: BulbIcon,
};

export interface ToolDef {
  label: string;
  Icon: Icon;
  /** physicsTopics faqat fizika hisoblagichiga uzatiladi */
  render: (opts: { physicsTopics?: string[] }) => ReactNode;
}

/** Mavzu ichida ochiladigan mavjud hisoblagichlar */
export const TOOLS: Record<ToolId, ToolDef> = {
  solver: { label: 'Tenglama yechuvchi', Icon: StepsIcon, render: () => <Solver /> },
  graph: { label: 'Grafik chizgich', Icon: GraphIcon, render: () => <Graph /> },
  geometry: { label: 'Shakllar hisoblagichi', Icon: ShapesIcon, render: () => <Geometry /> },
  physics: {
    label: 'Fizika hisoblagichi',
    Icon: AtomIcon,
    render: ({ physicsTopics }) => <Physics only={physicsTopics} />,
  },
};

/** "1-bob. Funksiyalar" → { label: "1-bob", name: "Funksiyalar" } */
export function splitChapterTitle(title: string): { label: string | null; name: string } {
  const m = /^((?:\d+-bob)|(?:[IVXLC]+ bob))\.\s*(.+)$/.exec(title);
  return m ? { label: m[1], name: m[2] } : { label: null, name: title };
}
