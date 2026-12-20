import type { ReactNode } from 'react';
import type { SchemeId } from './types';

/** Strelka (yo'nalish) chizig'i */
function Arrow({ x1, y1, x2, y2, label, lx, ly, kind = 'force' }: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  label?: string;
  lx?: number;
  ly?: number;
  kind?: 'force' | 'motion';
}) {
  return (
    <g>
      <line className={`ph-arrow ph-arrow--${kind}`} x1={x1} y1={y1} x2={x2} y2={y2} markerEnd={`url(#ph-head-${kind})`} />
      {label && (
        <text className={`ph-label ph-label--${kind}`} x={lx ?? (x1 + x2) / 2} y={ly ?? (y1 + y2) / 2 - 8} textAnchor="middle">
          {label}
        </text>
      )}
    </g>
  );
}

/** O'lcham chizig'i: |←— s —→| */
function Dimension({ x1, x2, y, label }: { x1: number; x2: number; y: number; label: string }) {
  return (
    <g className="ph-dim">
      <line x1={x1} y1={y - 6} x2={x1} y2={y + 6} />
      <line x1={x2} y1={y - 6} x2={x2} y2={y + 6} />
      <line x1={x1} y1={y} x2={x2} y2={y} markerStart="url(#ph-head-dim)" markerEnd="url(#ph-head-dim)" />
      <text className="ph-label" x={(x1 + x2) / 2} y={y + 18} textAnchor="middle">
        {label}
      </text>
    </g>
  );
}

function Car({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect className="ph-obj" x={x} y={y - 22} width={46} height={16} rx={4} />
      <rect className="ph-obj" x={x + 9} y={y - 32} width={26} height={12} rx={3} />
      <circle className="ph-wheel" cx={x + 11} cy={y - 4} r={5} />
      <circle className="ph-wheel" cx={x + 35} cy={y - 4} r={5} />
    </g>
  );
}

function Clock({ x, y, label }: { x: number; y: number; label: string }) {
  return (
    <g>
      <circle className="ph-clock" cx={x} cy={y} r={13} />
      <line className="ph-clock-hand" x1={x} y1={y} x2={x} y2={y - 8} />
      <line className="ph-clock-hand" x1={x} y1={y} x2={x + 6} y2={y + 3} />
      <text className="ph-label" x={x + 20} y={y + 5}>
        {label}
      </text>
    </g>
  );
}

const Ground = ({ y, x1 = 14, x2 = 306 }: { y: number; x1?: number; x2?: number }) => (
  <g>
    <line className="ph-ground" x1={x1} y1={y} x2={x2} y2={y} />
    {Array.from({ length: Math.floor((x2 - x1) / 14) }, (_, i) => (
      <line key={i} className="ph-hatch" x1={x1 + i * 14 + 8} y1={y} x2={x1 + i * 14} y2={y + 8} />
    ))}
  </g>
);

const SCHEMES: Record<SchemeId, ReactNode> = {
  uniform: (
    <>
      <Ground y={104} />
      <Car x={28} y={104} />
      <Arrow x1={80} y1={84} x2={140} y2={84} label="v = const" lx={110} ly={74} kind="motion" />
      <Car x={236} y={104} />
      <Dimension x1={28} x2={236} y={128} label="s" />
      <Clock x={262} y={34} label="t" />
    </>
  ),
  accelerated: (
    <>
      <Ground y={104} />
      <Car x={24} y={104} />
      <Arrow x1={74} y1={84} x2={100} y2={84} label="v₀" lx={88} ly={74} kind="motion" />
      <Car x={214} y={104} />
      <Arrow x1={264} y1={84} x2={306} y2={84} label="v" lx={284} ly={74} kind="motion" />
      <Arrow x1={130} y1={40} x2={190} y2={40} label="a" lx={160} ly={30} kind="force" />
      <Dimension x1={24} x2={214} y={128} label="s" />
      <Clock x={40} y={34} label="t" />
    </>
  ),
  freefall: (
    <>
      <Ground y={132} x1={40} x2={280} />
      <circle className="ph-ball" cx={120} cy={22} r={10} />
      <line className="ph-dash" x1={120} y1={34} x2={120} y2={132} />
      <text className="ph-label" x={104} y={84} textAnchor="end">
        h
      </text>
      <circle className="ph-ball ph-ball--ghost" cx={120} cy={110} r={10} />
      <Arrow x1={140} y1={100} x2={140} y2={128} label="v" lx={154} ly={118} kind="motion" />
      <Arrow x1={220} y1={30} x2={220} y2={80} label="g" lx={234} ly={60} kind="force" />
      <Clock x={262} y={110} label="t" />
    </>
  ),
  newton: (
    <>
      <Ground y={112} />
      <rect className="ph-obj" x={110} y={62} width={76} height={50} rx={4} />
      <text className="ph-label ph-label--in" x={148} y={92} textAnchor="middle">
        m
      </text>
      <Arrow x1={186} y1={87} x2={262} y2={87} label="F" lx={226} ly={77} kind="force" />
      <Arrow x1={120} y1={42} x2={176} y2={42} label="a" lx={148} ly={32} kind="motion" />
    </>
  ),
  weight: (
    <>
      <Ground y={104} />
      <rect className="ph-obj" x={120} y={52} width={70} height={52} rx={4} />
      <text className="ph-label ph-label--in" x={170} y={74} textAnchor="middle">
        m
      </text>
      <circle className="ph-dot" cx={155} cy={78} r={3} />
      <Arrow x1={155} y1={78} x2={155} y2={140} label="P" lx={168} ly={132} kind="force" />
      <Arrow x1={250} y1={30} x2={250} y2={70} label="g" lx={264} ly={54} kind="motion" />
    </>
  ),
  work: (
    <>
      <Ground y={104} />
      <rect className="ph-obj" x={30} y={66} width={50} height={38} rx={4} />
      <rect className="ph-obj ph-obj--ghost" x={210} y={66} width={50} height={38} rx={4} />
      <Arrow x1={80} y1={85} x2={140} y2={85} label="F" lx={110} ly={75} kind="force" />
      <Dimension x1={30} x2={210} y={126} label="s" />
      <text className="ph-label" x={235} y={56} textAnchor="middle">
        A
      </text>
      <Clock x={272} y={28} label="t" />
    </>
  ),
  pressure: (
    <>
      <Ground y={118} />
      <rect className="ph-obj" x={100} y={58} width={120} height={52} rx={3} />
      <rect className="ph-area" x={100} y={110} width={120} height={8} />
      {[124, 160, 196].map((x) => (
        <Arrow key={x} x1={x} y1={14} x2={x} y2={54} kind="force" />
      ))}
      <text className="ph-label ph-label--force" x={236} y={34}>
        F
      </text>
      <text className="ph-label" x={236} y={118}>
        S
      </text>
      <text className="ph-label ph-label--in" x={160} y={90} textAnchor="middle">
        p
      </text>
    </>
  ),
  density: (
    <>
      <polygon className="ph-obj ph-obj--side" points="170,40 200,22 200,92 170,110" />
      <polygon className="ph-obj ph-obj--top" points="100,40 130,22 200,22 170,40" />
      <rect className="ph-obj" x={100} y={40} width={70} height={70} />
      <text className="ph-label ph-label--in" x={135} y={80} textAnchor="middle">
        m
      </text>
      <text className="ph-label" x={214} y={70}>
        V
      </text>
      <text className="ph-label ph-label--force" x={135} y={136} textAnchor="middle">
        ρ = m / V
      </text>
    </>
  ),
};

/** Mavzuga mos kichik sxema */
export function Scheme({ id, title }: { id: SchemeId; title: string }) {
  return (
    <svg className="ph-scheme" viewBox="0 0 320 150" role="img" aria-label={`${title} sxemasi`}>
      <defs>
        <marker id="ph-head-force" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" className="ph-head--force" />
        </marker>
        <marker id="ph-head-motion" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" className="ph-head--motion" />
        </marker>
        <marker id="ph-head-dim" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" className="ph-head--dim" />
        </marker>
      </defs>
      {SCHEMES[id]}
    </svg>
  );
}
