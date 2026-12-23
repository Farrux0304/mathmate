import type { ComponentType, ReactNode, SVGProps } from 'react';
import {
  AtomIcon,
  BulbIcon,
  DotIcon,
  FlaskIcon,
  GraphIcon,
  PencilIcon,
  ShapesIcon,
  StepsIcon,
} from '../../components/icons';
import type { ToolId, TopicKind } from '../../content';
import { Geometry } from '../geometry/Geometry';
import { Graph } from '../graph/Graph';
import { Physics } from '../physics/Physics';
import { Solver } from '../solver/Solver';

type Icon = ComponentType<SVGProps<SVGSVGElement>>;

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
