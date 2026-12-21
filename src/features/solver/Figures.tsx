import type { Figure, FigurePoint, NumberLineFigure, ParabolaFigure } from './types';

const W = 320;
const LEFT = 14;
const RIGHT = 300;

/**
 * Nuqtalar sxematik joylashtiriladi (masshtabsiz, maktab daftaridagidek):
 * 1 ta — o'rtada, 2 ta — teng oraliqlarda.
 */
function pointXs(n: number): number[] {
  if (n === 1) return [160];
  if (n === 2) return [110, 210];
  return [];
}

/** i-oraliqning chap va o'ng chegarasi (piksel) */
function regionSpan(i: number, xs: number[]): [number, number] {
  return [i === 0 ? LEFT : xs[i - 1], i === xs.length ? RIGHT : xs[i]];
}

function Dot({ x, y, p }: { x: number; y: number; p: FigurePoint }) {
  return <circle cx={x} cy={y} r={5.5} className={p.closed ? 'fig-dot fig-dot--closed' : 'fig-dot fig-dot--open'} />;
}

function AxisArrow({ y, variable }: { y: number; variable: string }) {
  return (
    <>
      <line x1={LEFT - 6} y1={y} x2={RIGHT + 10} y2={y} className="fig-axis" />
      <path d={`M${RIGHT + 12} ${y} l-8 -4 v8 z`} className="fig-arrow" />
      <text x={RIGHT + 6} y={y + 18} className="fig-var" textAnchor="middle">
        {variable}
      </text>
    </>
  );
}

function NumberLine({ fig }: { fig: NumberLineFigure }) {
  const y = 44;
  const xs = pointXs(fig.points.length);
  const regions = fig.signs.map((sign, i) => {
    const [a, b] = regionSpan(i, xs);
    return { sign, a, b, shaded: fig.shaded[i] };
  });
  const describe = regions
    .map((r, i) => `${i + 1}-oraliq: ishora ${r.sign}, ${r.shaded ? 'yechimga kiradi' : 'kirmaydi'}`)
    .join('; ');

  return (
    <svg
      className="fig"
      viewBox={`0 0 ${W + 16} 78`}
      role="img"
      aria-label={`Son o‘qi. Nuqtalar: ${fig.points.map((p) => p.label).join(', ') || 'yo‘q'}. ${describe}.`}
    >
      {regions.map((r, i) =>
        r.shaded ? (
          <g key={`s${i}`}>
            <rect x={r.a} y={y - 9} width={r.b - r.a} height={18} rx={4} className="fig-shade" />
            <line x1={r.a} y1={y} x2={r.b} y2={y} className="fig-solution" />
          </g>
        ) : null,
      )}
      <AxisArrow y={y} variable={fig.variable} />
      {regions.map((r, i) => (
        <text
          key={`t${i}`}
          x={(r.a + r.b) / 2}
          y={y - 16}
          textAnchor="middle"
          className={`fig-sign${r.shaded ? ' is-on' : ''}`}
        >
          {r.sign === '-' ? '−' : r.sign}
        </text>
      ))}
      {fig.points.map((p, i) => (
        <g key={`p${i}`}>
          <Dot x={xs[i]} y={y} p={p} />
          <text x={xs[i]} y={y + 26} textAnchor="middle" className="fig-label">
            {p.label}
          </text>
        </g>
      ))}
    </svg>
  );
}

function Parabola({ fig }: { fig: ParabolaFigure }) {
  const dir = fig.up ? 1 : -1;
  const n = fig.points.length;
  const xs = pointXs(n);

  // Ekran koordinatasi: y o'qi pastga qarab o'sadi
  let axisY: number;
  let f: (x: number) => number;
  if (n === 2) {
    axisY = fig.up ? 92 : 68;
    f = (x) => axisY - dir * 0.018 * (x - xs[0]) * (x - xs[1]);
  } else if (n === 1) {
    axisY = fig.up ? 132 : 28;
    f = (x) => axisY - dir * 0.012 * (x - xs[0]) ** 2;
  } else {
    axisY = fig.up ? 132 : 28;
    f = (x) => axisY - dir * (0.012 * (x - 160) ** 2 + 34);
  }

  const pts: string[] = [];
  for (let x = LEFT; x <= RIGHT; x += 2) {
    const y = f(x);
    if (y >= 6 && y <= 154) pts.push(`${x},${y.toFixed(1)}`);
  }

  const labelY = fig.up ? axisY + 20 : axisY - 12;
  const anchors = n === 2 ? ['end', 'start'] : ['middle'];
  const dx = n === 2 ? [-7, 7] : [0];

  return (
    <svg
      className="fig"
      viewBox={`0 0 ${W + 16} 160`}
      role="img"
      aria-label={`Parabola sxemasi: tarmoqlari ${fig.up ? 'yuqoriga' : 'pastga'}, x o‘qi bilan umumiy nuqtalar: ${
        fig.points.map((p) => p.label).join(', ') || 'yo‘q'
      }.`}
    >
      {fig.shaded.map((on, i) => {
        if (!on) return null;
        const [a, b] = regionSpan(i, xs);
        return <line key={`s${i}`} x1={a} y1={axisY} x2={b} y2={axisY} className="fig-solution fig-solution--axis" />;
      })}
      <AxisArrow y={axisY} variable={fig.variable} />
      <polyline points={pts.join(' ')} className="fig-curve" />
      {fig.points.map((p, i) => (
        <g key={`p${i}`}>
          <Dot x={xs[i]} y={axisY} p={p} />
          <text x={xs[i] + dx[i]} y={labelY} textAnchor={anchors[i] as 'start'} className="fig-label">
            {p.label}
          </text>
        </g>
      ))}
    </svg>
  );
}

/** Qadamga ilova qilingan chizma */
export function StepFigure({ figure }: { figure: Figure }) {
  return (
    <div className="step__figure">{figure.type === 'numberLine' ? <NumberLine fig={figure} /> : <Parabola fig={figure} />}</div>
  );
}
