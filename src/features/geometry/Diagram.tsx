import type { DiagramSpec, P } from './types';

const W = 320;
const H = 220;
const PAD = 40;

interface DiagramProps {
  spec: DiagramSpec;
  title: string;
}

/** Shaklni SVG'da chizadi: matematik koordinatalar avtomatik ravishda maydonga sig'diriladi. */
export function Diagram({ spec, title }: DiagramProps) {
  // Chegaralar
  const pts: P[] = [...(spec.polygon ?? [])];
  spec.segments?.forEach((s) => pts.push(s.a, s.b));
  if (spec.circle) {
    const { c, r } = spec.circle;
    pts.push({ x: c.x - r, y: c.y - r }, { x: c.x + r, y: c.y + r });
  }
  const minX = Math.min(...pts.map((p) => p.x));
  const maxX = Math.max(...pts.map((p) => p.x));
  const minY = Math.min(...pts.map((p) => p.y));
  const maxY = Math.max(...pts.map((p) => p.y));
  const bw = Math.max(maxX - minX, 1e-9);
  const bh = Math.max(maxY - minY, 1e-9);
  const s = Math.min((W - 2 * PAD) / bw, (H - 2 * PAD) / bh);
  const ox = (W - bw * s) / 2;
  const oy = (H - bh * s) / 2;

  /** Matematik nuqta → SVG nuqta (y pastga) */
  const m = (p: P): P => ({ x: ox + (p.x - minX) * s, y: H - oy - (p.y - minY) * s });

  const poly = spec.polygon?.map(m);
  const center: P = poly
    ? { x: poly.reduce((t, p) => t + p.x, 0) / poly.length, y: poly.reduce((t, p) => t + p.y, 0) / poly.length }
    : spec.circle
      ? m(spec.circle.c)
      : { x: W / 2, y: H / 2 };

  const labelPos = (a: P, b: P, place?: string): { p: P; anchor: 'middle' | 'start' | 'end' } => {
    const A = m(a);
    const B = m(b);
    const mid = { x: (A.x + B.x) / 2, y: (A.y + B.y) / 2 };
    if (place === 'above') return { p: { x: mid.x, y: mid.y - 10 }, anchor: 'middle' };
    if (place === 'below') return { p: { x: mid.x, y: mid.y + 16 }, anchor: 'middle' };
    if (place === 'right') return { p: { x: mid.x + 7, y: mid.y + 4 }, anchor: 'start' };
    if (place === 'left') return { p: { x: mid.x - 7, y: mid.y + 4 }, anchor: 'end' };
    const dx = B.x - A.x;
    const dy = B.y - A.y;
    const len = Math.hypot(dx, dy) || 1;
    let nx = -dy / len;
    let ny = dx / len;
    if (nx * (mid.x - center.x) + ny * (mid.y - center.y) < 0) {
      nx = -nx;
      ny = -ny;
    }
    const p = { x: mid.x + nx * 16, y: mid.y + ny * 16 + 4 };
    const anchor = Math.abs(nx) > 0.6 ? (nx > 0 ? 'start' : 'end') : 'middle';
    return { p: { x: anchor === 'middle' ? p.x : p.x - nx * 8, y: p.y }, anchor };
  };

  return (
    <svg className="geo-diagram" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${title} chizmasi`}>
      {poly && <polygon className="geo-diagram__shape" points={poly.map((p) => `${p.x},${p.y}`).join(' ')} />}
      {spec.circle && (
        <circle className="geo-diagram__shape" cx={m(spec.circle.c).x} cy={m(spec.circle.c).y} r={spec.circle.r * s} />
      )}
      {spec.segments?.map((seg, i) => {
        const A = m(seg.a);
        const B = m(seg.b);
        return (
          <line
            key={i}
            className={seg.dashed ? 'geo-diagram__dash' : 'geo-diagram__line'}
            x1={A.x}
            y1={A.y}
            x2={B.x}
            y2={B.y}
          />
        );
      })}
      {spec.rightAngles?.map((ra, i) => {
        const A = m(ra.at);
        const unit = (q: P) => {
          const Q = m(q);
          const l = Math.hypot(Q.x - A.x, Q.y - A.y) || 1;
          return { x: (Q.x - A.x) / l, y: (Q.y - A.y) / l };
        };
        const u = unit(ra.t1);
        const v = unit(ra.t2);
        const k = 11;
        const d = `M ${A.x + u.x * k} ${A.y + u.y * k} L ${A.x + (u.x + v.x) * k} ${A.y + (u.y + v.y) * k} L ${A.x + v.x * k} ${A.y + v.y * k}`;
        return <path key={i} className="geo-diagram__angle" d={d} />;
      })}
      {spec.dots?.map((p, i) => {
        const D = m(p);
        return <circle key={i} className="geo-diagram__dot" cx={D.x} cy={D.y} r={3} />;
      })}
      {spec.labels.map((l, i) => {
        const { p, anchor } = labelPos(l.a, l.b, l.place);
        return (
          <text key={i} className="geo-diagram__label" x={p.x} y={p.y} textAnchor={anchor}>
            {l.text}
          </text>
        );
      })}
    </svg>
  );
}
