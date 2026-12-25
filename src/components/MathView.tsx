import { useLayoutEffect, useMemo, useRef } from 'react';
import katex from 'katex';

interface MathViewProps {
  /** LaTeX ifoda */
  tex: string;
  /** Alohida qatorda, kattaroq (display) ko'rinishda */
  block?: boolean;
  className?: string;
}

/** Uzun formula ko'pi bilan oddiy shriftning shu ulushigacha kichrayadi; undan uzuni yon tomonga suriladi */
const MIN_FIT = 0.65;

/** LaTeX formulani KaTeX bilan chiroyli ko'rsatadi. Xato bo'lsa — matnning o'zini ko'rsatadi. */
export function MathView({ tex, block = false, className }: MathViewProps) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(tex, {
        displayMode: block,
        throwOnError: true,
        strict: 'ignore',
        output: 'html',
      });
    } catch {
      return null;
    }
  }, [tex, block]);

  // Tor ekranda uzun formula kesilib qolmasin: kengligi yetguncha kichraytiriladi (--fit, global.css)
  const ref = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!block || html === null || !el) return;
    let width = -1;
    const fit = () => {
      width = el.clientWidth;
      el.style.removeProperty('--fit');
      delete el.dataset.scroll;
      const ratio = width / el.scrollWidth;
      if (width === 0 || ratio >= 1) return;
      // Telefonda katta shrift yoqilgan bo'lsa, kichraytirishga ko'proq joy bor
      const zoom = parseFloat(getComputedStyle(el).getPropertyValue('--text-zoom')) || 1;
      el.style.setProperty('--fit', Math.max(MIN_FIT / zoom, ratio * 0.99).toFixed(3));
      // Shunda ham sig'masa (katta jadval) — davomi borligi yon soya bilan ko'rsatiladi
      if (el.scrollWidth > el.clientWidth + 1) el.dataset.scroll = '';
    };
    fit();
    const observer = new ResizeObserver(() => {
      if (el.clientWidth !== width) fit();
    });
    observer.observe(el);
    // KaTeX shrifti kechroq yuklansa, formula kengligi o'zgaradi
    let active = true;
    void document.fonts?.ready.then(() => active && fit());
    return () => {
      active = false;
      observer.disconnect();
    };
  }, [html, block]);

  const cls = ['math', block ? 'math--block' : '', className ?? ''].filter(Boolean).join(' ');

  if (html === null) {
    return <span className={cls}>{tex}</span>;
  }
  return <span ref={ref} className={cls} dangerouslySetInnerHTML={{ __html: html }} />;
}
