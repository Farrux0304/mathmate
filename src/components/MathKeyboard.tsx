import { useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import type { MathKeyboardControl } from '../hooks/useMathKeyboard';
import { useTextZoom } from '../hooks/useTextZoom';

/** App.tsx dagi joy: klaviatura shu yerga chiziladi va sahifa balandligini qisqartiradi */
export const KEYBOARD_SLOT_ID = 'keyboard-slot';

interface Key {
  label: string;
  /** Kursor joyiga qo'shiladigan matn */
  insert?: string;
  action?: 'left' | 'right' | 'back' | 'enter';
  variant?: 'num' | 'op' | 'fn' | 'danger' | 'accent';
  aria?: string;
  /** Nechta ustun va qatorni egallaydi */
  cols?: number;
  rows?: number;
}

const digit = (d: string): Key => ({ label: d, insert: d });

/** \uFE0E — telefon strelkalarni emoji qilib chizmasin */
const LEFT: Key = { label: '◀\uFE0E', action: 'left', variant: 'op', aria: 'Kursorni chapga' };
const RIGHT: Key = { label: '▶\uFE0E', action: 'right', variant: 'op', aria: 'Kursorni o‘ngga' };
const BACK: Key = { label: '⌫', action: 'back', variant: 'danger', aria: 'O‘chirish' };
const X: Key = { label: 'x', insert: 'x', variant: 'fn', aria: 'x o‘zgaruvchi' };
const OPEN: Key = { label: '(', insert: '(', variant: 'fn', aria: 'Ochuvchi qavs' };
const CLOSE: Key = { label: ')', insert: ')', variant: 'fn', aria: 'Yopuvchi qavs' };
const PLUS: Key = { label: '+', insert: ' + ', variant: 'op', aria: 'Qo‘shish' };
const MINUS: Key = { label: '−', insert: ' - ', variant: 'op', aria: 'Ayirish' };
const DIVIDE: Key = { label: '÷', insert: '/', variant: 'op', aria: 'Bo‘lish' };
const DOT: Key = { label: '.', insert: '.', aria: 'O‘nli nuqta' };
const PI: Key = { label: 'π', insert: 'pi', variant: 'fn', aria: 'Pi soni' };
const E: Key = { label: 'e', insert: 'e', variant: 'fn', aria: 'e soni' };
const SQUARE: Key = { label: 'x²', insert: '^2', variant: 'fn', aria: 'Kvadrat' };
const DONE: Key = { label: 'Tayyor', action: 'enter', variant: 'accent', cols: 2, rows: 2 };

/** Hamma sahifa 6 ustun × 5 qator. Tengsizlik belgilari yo'q bo'lsa, "=" va "Yechish" kengayadi. */
export function solverKeys(equals: boolean, inequality: boolean): Key[] {
  const times: Key = { label: '×', insert: '×', variant: 'op', aria: 'Ko‘paytirish' };
  const eq: Key = { label: '=', insert: ' = ', variant: 'op', aria: 'Teng' };
  const solve: Key = { label: 'Yechish', action: 'enter', variant: 'accent' };
  return [
    X,
    { label: 'x²', insert: 'x^2', variant: 'fn', aria: 'x kvadrat' },
    { label: '√', insert: '√', variant: 'fn', aria: 'Kvadrat ildiz' },
    OPEN, CLOSE, BACK,

    digit('7'), digit('8'), digit('9'), DIVIDE, LEFT, RIGHT,

    digit('4'), digit('5'), digit('6'), times,
    ...(inequality
      ? [
          { label: '>', insert: ' > ', variant: 'op', aria: 'Katta' } as Key,
          { label: '<', insert: ' < ', variant: 'op', aria: 'Kichik' } as Key,
        ]
      : [{ ...eq, cols: 2 }]),

    digit('1'), digit('2'), digit('3'), MINUS,
    ...(inequality
      ? [
          { label: '≥', insert: ' >= ', variant: 'op', aria: 'Katta yoki teng' } as Key,
          { label: '≤', insert: ' <= ', variant: 'op', aria: 'Kichik yoki teng' } as Key,
        ]
      : [{ ...solve, cols: 2, rows: 2 }]),

    digit('0'),
    { label: ',', insert: ',', aria: 'O‘nli vergul' },
    DOT,
    PLUS,
    ...(inequality ? (equals ? [eq, solve] : [{ ...solve, cols: 2 }]) : []),
  ];
}

const GRAPH_NUMBERS: Key[] = [
  X, SQUARE, { label: '^', insert: '^', variant: 'fn', aria: 'Daraja' }, OPEN, CLOSE, BACK,
  digit('7'), digit('8'), digit('9'), DIVIDE, LEFT, RIGHT,
  digit('4'), digit('5'), digit('6'), { label: '×', insert: '*', variant: 'op', aria: 'Ko‘paytirish' }, PI, E,
  digit('1'), digit('2'), digit('3'), MINUS, DONE,
  { ...digit('0'), cols: 2 }, DOT, PLUS,
];

/** 'log' ataylab yo'q: grafikda log() natural logarifm, chalkashmaslik uchun faqat ln va lg */
const GRAPH_FUNCTIONS: Key[] = [
  X, SQUARE, { label: 'xⁿ', insert: '^', variant: 'fn', aria: 'Daraja' }, OPEN, CLOSE, BACK,
  { label: 'sin', insert: 'sin(', variant: 'fn', aria: 'Sinus' },
  { label: 'cos', insert: 'cos(', variant: 'fn', aria: 'Kosinus' },
  { label: 'tg', insert: 'tg(', variant: 'fn', aria: 'Tangens' },
  { label: 'ctg', insert: 'ctg(', variant: 'fn', aria: 'Kotangens' },
  LEFT, RIGHT,
  { label: 'arcsin', insert: 'arcsin(', variant: 'fn', aria: 'Arksinus', cols: 2 },
  { label: 'arccos', insert: 'arccos(', variant: 'fn', aria: 'Arkkosinus', cols: 2 },
  { label: 'arctg', insert: 'arctg(', variant: 'fn', aria: 'Arktangens', cols: 2 },
  { label: 'ln', insert: 'ln(', variant: 'fn', aria: 'Natural logarifm' },
  { label: 'lg', insert: 'lg(', variant: 'fn', aria: 'O‘nli logarifm' },
  { label: '√', insert: 'sqrt(', variant: 'fn', aria: 'Kvadrat ildiz' },
  { label: '|x|', insert: 'abs(', variant: 'fn', aria: 'Modul' },
  DONE,
  { ...PI, cols: 2 }, { ...E, cols: 2 },
];

export interface KeyboardPage {
  /** Almashtirgichdagi yozuv */
  label: string;
  aria: string;
  keys: Key[];
}

export const GRAPH_PAGES: KeyboardPage[] = [
  { label: '123', aria: 'Raqamlar', keys: GRAPH_NUMBERS },
  { label: 'f(x)', aria: 'Funksiyalar', keys: GRAPH_FUNCTIONS },
];

/**
 * Grafik tahlilchisi yopishib qolgan nomlarni ajratolmaydi ("xsin(x)", "2ln(x)", "xpi" — xato).
 * Shunday joyda ko'paytirish belgisi qo'yiladi: x → sin( = "x*sin(".
 */
export function separateNames(before: string, text: string): string {
  if (!/^[a-z]/.test(text)) return text;
  const glued = /[a-z]$/i.test(before) || (/\d$/.test(before) && /^(?:tg|ctg|ln|lg|arc)/.test(text));
  return glued ? `*${text}` : text;
}

interface MathKeyboardProps {
  kb: MathKeyboardControl;
  pages: KeyboardPage[];
  /** "Yechish" / "Tayyor" */
  onEnter: () => void;
  /** Qo'shiladigan matnni oldidagi matnga moslash */
  prepare?: (before: string, text: string) => string;
}

export function MathKeyboard(props: MathKeyboardProps) {
  const slot = props.kb.activeId !== null ? document.getElementById(KEYBOARD_SLOT_ID) : null;
  return slot && createPortal(<Panel {...props} />, slot);
}

function Panel({ kb, pages, onEnter, prepare }: MathKeyboardProps) {
  const [pageIndex, setPageIndex] = useState(0);
  const page = pages[pageIndex] ?? pages[0];
  const rootRef = useRef<HTMLDivElement>(null);
  useTextZoom(rootRef);

  const press = (k: Key) => {
    if (k.insert !== undefined) return kb.insert(k.insert, prepare);
    switch (k.action) {
      case 'left':
        return kb.move(-1);
      case 'right':
        return kb.move(1);
      case 'back':
        return kb.backspace();
      case 'enter':
        return onEnter();
    }
  };

  return (
    <div
      ref={rootRef}
      className="math-kb"
      role="group"
      aria-label="Klaviatura"
      // Bosilganda input fokusini yo'qotmasin
      onPointerDown={(e) => e.preventDefault()}
      onMouseDown={(e) => e.preventDefault()}
    >
      <div className="math-kb__head">
        {pages.length > 1 && !kb.system && (
          <div className="seg" role="group" aria-label="Klaviatura sahifasi">
            {pages.map((p, i) => (
              <button
                key={p.label}
                type="button"
                className={p === page ? 'is-active' : ''}
                aria-pressed={p === page}
                aria-label={p.aria}
                onClick={() => setPageIndex(i)}
              >
                {p.label}
              </button>
            ))}
          </div>
        )}
        <button
          type="button"
          className={`math-kb__btn math-kb__system${kb.system ? ' is-active' : ''}`}
          aria-pressed={kb.system}
          onClick={kb.toggleSystem}
        >
          Tizim klaviaturasi
        </button>
        <button type="button" className="math-kb__btn" onClick={kb.close}>
          Yopish
        </button>
      </div>

      {/* Tizim klaviaturasi yoqilganda ikkita klaviatura ekranga sig'maydi — faqat sarlavha qoladi */}
      {!kb.system && (
        <div className="math-kb__grid">
          {page.keys.map((k) => (
            <button
              key={k.label}
              type="button"
              className={`key key--${k.variant ?? 'num'}${k.action === 'enter' ? ' key--enter' : ''}`}
              style={{ gridColumn: `span ${k.cols ?? 1}`, gridRow: `span ${k.rows ?? 1}` }}
              aria-label={k.aria ?? k.label}
              onClick={() => press(k)}
            >
              <span className="key__label">{k.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
