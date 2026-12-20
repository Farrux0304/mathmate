import { useCallback, useEffect, useRef, type PointerEvent as ReactPointerEvent } from 'react';
import type { PlotFn } from './compile';
import {
  DEFAULT_VIEW,
  formatTick,
  niceStep,
  pan,
  toMathX,
  toScreenX,
  toScreenY,
  zoomAt,
  type Size,
  type View,
} from './view';

export interface Plot {
  id: string;
  fn: PlotFn;
  /** CSS o'zgaruvchisi nomi, masalan "--plot-1" (mavzuga qarab rang o'zgaradi) */
  colorVar: string;
}

interface GraphCanvasProps {
  plots: Plot[];
}

type Point = { x: number; y: number };

/** Funksiyalar grafigini canvas'da chizadi; siljitish va zoom'ni qo'llab-quvvatlaydi. */
export function GraphCanvas({ plots }: GraphCanvasProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const viewRef = useRef<View>(DEFAULT_VIEW);
  const sizeRef = useRef<Size>({ w: 300, h: 300 });
  const plotsRef = useRef<Plot[]>(plots);
  const frameRef = useRef<number | null>(null);
  const pointersRef = useRef(new Map<number, Point>());

  const draw = useCallback(() => {
    frameRef.current = null;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { w, h } = sizeRef.current;
    const v = viewRef.current;
    const s = sizeRef.current;
    const dpr = window.devicePixelRatio || 1;
    const css = getComputedStyle(canvas);
    const color = (name: string) => css.getPropertyValue(name).trim() || '#888';

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = color('--graph-bg');
    ctx.fillRect(0, 0, w, h);

    const step = niceStep(v.scale);
    const minor = step / 5;
    const xMin = toMathX(v, s, 0);
    const xMax = toMathX(v, s, w);
    const yMin = v.cy - h / 2 / v.scale;
    const yMax = v.cy + h / 2 / v.scale;

    // Panjara chiziqlari
    const gridLines = (st: number, stroke: string) => {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let gx = Math.ceil(xMin / st) * st; gx <= xMax; gx += st) {
        const px = Math.round(toScreenX(v, s, gx)) + 0.5;
        ctx.moveTo(px, 0);
        ctx.lineTo(px, h);
      }
      for (let gy = Math.ceil(yMin / st) * st; gy <= yMax; gy += st) {
        const py = Math.round(toScreenY(v, s, gy)) + 0.5;
        ctx.moveTo(0, py);
        ctx.lineTo(w, py);
      }
      ctx.stroke();
    };
    gridLines(minor, color('--graph-grid-minor'));
    gridLines(step, color('--graph-grid'));

    // O'qlar
    const ox = toScreenX(v, s, 0);
    const oy = toScreenY(v, s, 0);
    ctx.strokeStyle = color('--graph-axis');
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    if (oy >= 0 && oy <= h) {
      ctx.moveTo(0, oy);
      ctx.lineTo(w, oy);
    }
    if (ox >= 0 && ox <= w) {
      ctx.moveTo(ox, 0);
      ctx.lineTo(ox, h);
    }
    ctx.stroke();

    // O'q yozuvlari (o'q ekrandan chiqib ketsa — chetga yopishadi)
    ctx.fillStyle = color('--graph-label');
    ctx.font = '11px system-ui, -apple-system, "Segoe UI", sans-serif';
    const labelY = Math.min(Math.max(oy + 4, 4), h - 16);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    for (let gx = Math.ceil(xMin / step) * step; gx <= xMax; gx += step) {
      if (Math.abs(gx) < step / 2) continue;
      ctx.fillText(formatTick(gx, step), toScreenX(v, s, gx), labelY);
    }
    const labelX = Math.min(Math.max(ox - 5, 34), w - 5);
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    for (let gy = Math.ceil(yMin / step) * step; gy <= yMax; gy += step) {
      if (Math.abs(gy) < step / 2) continue;
      ctx.fillText(formatTick(gy, step), labelX, toScreenY(v, s, gy));
    }
    if (ox >= 0 && ox <= w && oy >= 0 && oy <= h) {
      ctx.textAlign = 'right';
      ctx.textBaseline = 'top';
      ctx.fillText('0', ox - 4, oy + 4);
    }
    ctx.font = 'italic 13px Georgia, "Times New Roman", serif';
    if (oy >= 0 && oy <= h) {
      ctx.textAlign = 'right';
      ctx.textBaseline = 'bottom';
      ctx.fillText('x', w - 6, oy - 4);
    }
    if (ox >= 0 && ox <= w) {
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillText('y', ox + 6, 6);
    }

    // Funksiya grafiklari
    const limitTop = -h * 2;
    const limitBottom = h * 3;
    for (const plot of plotsRef.current) {
      ctx.strokeStyle = color(plot.colorVar);
      ctx.lineWidth = 2.5;
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      ctx.beginPath();

      let prev: { x: number; y: number; sy: number } | null = null;
      const stepPx = 0.5;
      for (let px = -1; px <= w + 1; px += stepPx) {
        const x = toMathX(v, s, px);
        const y = plot.fn(x);
        if (!Number.isFinite(y)) {
          prev = null; // aniqlanmagan nuqta — chiziq uziladi
          continue;
        }
        const sy = toScreenY(v, s, y);
        let connect = prev !== null;

        // Katta sakrash — uzilish (masalan, 1/x da x=0 yoki tan(x) asimptotasi)?
        if (prev && Math.abs(sy - prev.sy) > h) {
          const xm = (prev.x + x) / 2;
          const ym = plot.fn(xm);
          const lo = Math.min(prev.y, y);
          const hi = Math.max(prev.y, y);
          if (!Number.isFinite(ym) || ym < lo || ym > hi) connect = false;
        }

        const clampedY = Math.min(limitBottom, Math.max(limitTop, sy));
        if (connect) ctx.lineTo(px, clampedY);
        else ctx.moveTo(px, clampedY);
        prev = { x, y, sy };
      }
      ctx.stroke();
    }
  }, []);

  const requestDraw = useCallback(() => {
    if (frameRef.current === null) frameRef.current = requestAnimationFrame(draw);
  }, [draw]);

  const setView = useCallback(
    (next: View) => {
      viewRef.current = next;
      requestDraw();
    },
    [requestDraw],
  );

  // Funksiyalar o'zgarganda qayta chizish
  useEffect(() => {
    plotsRef.current = plots;
    requestDraw();
  }, [plots, requestDraw]);

  // O'lcham o'zgarishi (ekran burilishi, oyna kattalashishi)
  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      sizeRef.current = { w: rect.width, h: rect.height };
      canvas.width = Math.max(1, Math.round(rect.width * dpr));
      canvas.height = Math.max(1, Math.round(rect.height * dpr));
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
      draw();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    return () => ro.disconnect();
  }, [draw]);

  // Qorong'i/yorug' rejim almashganda ranglarni yangilash
  useEffect(() => {
    const mo = new MutationObserver(requestDraw);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => mo.disconnect();
  }, [requestDraw]);

  // Sichqoncha g'ildiragi bilan zoom (passive: false — sahifa aylanmasligi uchun)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const rect = canvas.getBoundingClientRect();
      const p = { x: e.clientX - rect.left, y: e.clientY - rect.top };
      const delta = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY;
      setView(zoomAt(viewRef.current, sizeRef.current, p, p, Math.exp(-delta * 0.0015)));
    };
    canvas.addEventListener('wheel', onWheel, { passive: false });
    return () => canvas.removeEventListener('wheel', onWheel);
  }, [setView]);

  useEffect(
    () => () => {
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
    },
    [],
  );

  // ——— Barmoq / sichqoncha bilan siljitish va pinch zoom ———
  const localPoint = (e: ReactPointerEvent<HTMLCanvasElement>): Point => {
    const rect = e.currentTarget.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  const onPointerDown = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      /* ba'zi brauzerlarda capture bo'lmasa ham siljitish ishlayveradi */
    }
    pointersRef.current.set(e.pointerId, localPoint(e));
  };

  const onPointerMove = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    const pointers = pointersRef.current;
    const prevPoint = pointers.get(e.pointerId);
    if (!prevPoint) return;
    const p = localPoint(e);

    if (pointers.size === 1) {
      pointers.set(e.pointerId, p);
      setView(pan(viewRef.current, p.x - prevPoint.x, p.y - prevPoint.y));
      return;
    }

    if (pointers.size >= 2) {
      const [idA, idB] = [...pointers.keys()];
      const oldA = pointers.get(idA)!;
      const oldB = pointers.get(idB)!;
      pointers.set(e.pointerId, p);
      const newA = pointers.get(idA)!;
      const newB = pointers.get(idB)!;

      const dist = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y);
      const mid = (a: Point, b: Point) => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });
      const oldDist = dist(oldA, oldB);
      const newDist = dist(newA, newB);
      if (oldDist < 1) return;
      setView(zoomAt(viewRef.current, sizeRef.current, mid(oldA, oldB), mid(newA, newB), newDist / oldDist));
    }
  };

  const onPointerEnd = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    pointersRef.current.delete(e.pointerId);
  };

  const zoomCenter = (factor: number) => {
    const { w, h } = sizeRef.current;
    const c = { x: w / 2, y: h / 2 };
    setView(zoomAt(viewRef.current, sizeRef.current, c, c, factor));
  };

  return (
    <div className="graph-canvas" ref={wrapRef}>
      <canvas
        ref={canvasRef}
        className="graph-canvas__el"
        role="img"
        aria-label="Funksiyalar grafigi. Bir barmoq bilan suring, ikki barmoq bilan kattalashtiring."
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
        onDoubleClick={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const p = { x: e.clientX - rect.left, y: e.clientY - rect.top };
          setView(zoomAt(viewRef.current, sizeRef.current, p, p, 2));
        }}
      />
      <div className="graph-canvas__controls">
        <button type="button" className="graph-ctrl" onClick={() => zoomCenter(1.5)} aria-label="Kattalashtirish">
          +
        </button>
        <button type="button" className="graph-ctrl" onClick={() => zoomCenter(1 / 1.5)} aria-label="Kichiklashtirish">
          −
        </button>
        <button type="button" className="graph-ctrl graph-ctrl--text" onClick={() => setView(DEFAULT_VIEW)} aria-label="Boshlang‘ich ko‘rinishga qaytarish">
          ⌂
        </button>
      </div>
    </div>
  );
}
