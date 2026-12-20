import { useMemo } from 'react';
import katex from 'katex';

interface MathViewProps {
  /** LaTeX ifoda */
  tex: string;
  /** Alohida qatorda, kattaroq (display) ko'rinishda */
  block?: boolean;
  className?: string;
}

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

  const cls = ['math', block ? 'math--block' : '', className ?? ''].filter(Boolean).join(' ');

  if (html === null) {
    return <span className={cls}>{tex}</span>;
  }
  return <span className={cls} dangerouslySetInnerHTML={{ __html: html }} />;
}
