import { useCallback, useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react';
import { flushSync } from 'react-dom';

/* ---------- Umumiy holat: App (pastki menyu va "orqaga" tugmasi) shu yerdan biladi ---------- */

let closeCurrent: (() => void) | null = null;
const listeners = new Set<() => void>();

function setCurrent(close: (() => void) | null) {
  closeCurrent = close;
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => void listeners.delete(listener);
}

/** Ekran klaviaturasi hozir ochiqmi */
export function useKeyboardOpen(): boolean {
  return useSyncExternalStore(subscribe, () => closeCurrent !== null);
}

/** Ochiq klaviaturani yopadi; ochiq bo'lmasa false qaytaradi */
export function closeKeyboard(): boolean {
  if (!closeCurrent) return false;
  closeCurrent();
  return true;
}

/* ---------- Barmoq/sichqoncha qo'yib yuborilishini kutish ---------- */

let pointerDown = false;
let waiting: Array<() => void> = [];
const release = () => {
  pointerDown = false;
  const run = waiting;
  waiting = [];
  run.forEach((fn) => setTimeout(fn, 0));
};
window.addEventListener('pointerdown', () => (pointerDown = true), true);
window.addEventListener('pointerup', release, true);
window.addEventListener('pointercancel', release, true);

/**
 * Klaviatura ochilganda/yopilganda sahifa siljiydi. Bosish tugamasdan siljisa, bosilgan tugma
 * barmoq ostidan qochib ketadi — shuning uchun avval bosish tugashini kutamiz.
 */
function afterPointer(fn: () => void) {
  if (pointerDown) waiting.push(fn);
  else setTimeout(fn, 0);
}

/* ---------- Matnni tahrirlash ---------- */

/** ⌫ bir bosishda butunlay o'chiradigan bo'laklar: "sin(", "pi", " + ", " >= " */
const CHUNK_RE =
  /(?:(?:arcsin|arccos|arctg|arctan|asin|acos|atan|sin|cos|tan|ctg|cot|tg|ln|lg|log10|log|sqrt|abs|exp|nthroot)\(|pi| ?(?:>=|<=|[-+=<>]) )$/i;

/** " + " va " - " ifoda boshida yoki boshqa amaldan keyin ishora bo'ladi — bo'sh joysiz yoziladi */
function fitSpaces(before: string, text: string): string {
  if ((text === ' + ' || text === ' - ') && /(?:^|[(^*/×+\-=<>])\s*$/.test(before)) return text.trim();
  return before === '' || before.endsWith(' ') ? text.trimStart() : text;
}

/** Input ichidagi matn uzun bo'lsa, kursor turgan joyni ko'rinadigan qilib suradi */
function revealCaret(el: HTMLInputElement, caret: number) {
  const ctx = document.createElement('canvas').getContext('2d');
  if (!ctx) return;
  const style = getComputedStyle(el);
  ctx.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
  const x = ctx.measureText(el.value.slice(0, caret)).width;
  const visible = el.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
  if (x < el.scrollLeft + 8) el.scrollLeft = Math.max(0, x - 24);
  else if (x > el.scrollLeft + visible - 8) el.scrollLeft = x - visible + 24;
}

export interface MathKeyboardControl {
  /** Fokusdagi input id'si; null — klaviatura yopiq */
  activeId: string | null;
  /** true — telefonning oddiy klaviaturasi ishlatiladi */
  system: boolean;
  toggleSystem: () => void;
  close: () => void;
  /** Kursor joyiga matn qo'shadi (belgilangan matn o'rniga). prepare — oldidagi matnga qarab moslash */
  insert: (text: string, prepare?: (before: string, text: string) => string) => void;
  backspace: () => void;
  /** Kursorni siljitish: -1 chapga, 1 o'ngga */
  move: (dir: -1 | 1) => void;
  /** Input'ga beriladigan xususiyatlar */
  fieldProps: {
    inputMode: 'none' | 'text';
    onFocus: (e: { currentTarget: HTMLInputElement }) => void;
    onBlur: () => void;
    onClick: () => void;
  };
}

/**
 * Ekran klaviaturasi mantig'i. Bir nechta input bitta klaviaturadan foydalanishi mumkin:
 * har biriga noyob id va fieldProps beriladi, onChange esa qaysi input o'zgarganini id orqali oladi.
 */
export function useMathKeyboard(onChange: (id: string, text: string) => void): MathKeyboardControl {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [system, setSystem] = useState(false);
  const elRef = useRef<HTMLInputElement | null>(null);

  const close = useCallback(() => {
    setActiveId(null);
    // Oddiy holatda fokus qoladi (kompyuterda yozishda davom etish mumkin);
    // tizim klaviaturasi esa faqat fokus olinganda yopiladi
    if (elRef.current?.inputMode === 'text') elRef.current.blur();
  }, []);

  const open = activeId !== null;
  useLayoutEffect(() => {
    if (!open) return;
    setCurrent(close);
    return () => {
      if (closeCurrent === close) setCurrent(null);
    };
  }, [open, close]);

  // Klaviatura joy egallagach, fokusdagi input ko'rinib tursin.
  // Tizim klaviaturasi oynani kichraytirganda ham (resize) shunday.
  useLayoutEffect(() => {
    if (!open) return;
    const reveal = () => elRef.current?.scrollIntoView({ block: 'nearest' });
    const frame = requestAnimationFrame(reveal);
    window.addEventListener('resize', reveal);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', reveal);
    };
  }, [open, activeId, system]);

  /** Fokus qayerdaligiga qarab klaviaturani ochadi yoki yopadi */
  const sync = () =>
    afterPointer(() => {
      const focused = document.activeElement;
      const el = elRef.current;
      if (el && el.isConnected && focused === el) setActiveId(el.id);
      else if (!focused?.closest('.math-kb')) setActiveId(null);
    });

  const placeCaret = (el: HTMLInputElement, caret: number) => {
    if (document.activeElement !== el) el.focus({ preventScroll: true });
    el.setSelectionRange(caret, caret);
    revealCaret(el, caret);
  };

  const selection = (el: HTMLInputElement): [number, number] => [
    el.selectionStart ?? el.value.length,
    el.selectionEnd ?? el.value.length,
  ];

  const replace = (el: HTMLInputElement, start: number, end: number, text: string) => {
    const next = el.value.slice(0, start) + text + el.value.slice(end);
    // React qiymatni darhol input'ga yozsin — shundan keyin kursor aniq joyiga qo'yiladi.
    // requestAnimationFrame kutilsa, tez bosishda keyingi tugma eski kursor joyini o'qib qolardi.
    flushSync(() => onChange(el.id, next));
    placeCaret(el, start + text.length);
  };

  return {
    activeId,
    system,
    close,
    toggleSystem: () => {
      const el = elRef.current;
      setSystem((s) => !s);
      if (!el) return;
      const [start, end] = selection(el);
      // Telefon inputMode o'zgarganini fokus qayta olinganda sezadi
      requestAnimationFrame(() => {
        el.blur();
        el.focus({ preventScroll: true });
        el.setSelectionRange(start, end);
      });
    },
    insert: (text, prepare) => {
      const el = elRef.current;
      if (!el) return;
      const [start, end] = selection(el);
      const before = el.value.slice(0, start);
      const fitted = fitSpaces(before, text);
      replace(el, start, end, prepare ? prepare(before, fitted) : fitted);
    },
    backspace: () => {
      const el = elRef.current;
      if (!el) return;
      const [start, end] = selection(el);
      if (start !== end) return replace(el, start, end, '');
      if (start === 0) return;
      const chunk = CHUNK_RE.exec(el.value.slice(0, start));
      replace(el, start - (chunk ? chunk[0].length : 1), start, '');
    },
    move: (dir) => {
      const el = elRef.current;
      if (!el) return;
      const [start, end] = selection(el);
      // Belgilangan matn bo'lsa, kursor uning chetiga o'tadi
      const next = start !== end ? (dir < 0 ? start : end) : start + dir;
      placeCaret(el, Math.min(el.value.length, Math.max(0, next)));
    },
    fieldProps: {
      inputMode: system ? 'text' : 'none',
      onFocus: (e) => {
        elRef.current = e.currentTarget;
        sync();
      },
      onBlur: sync,
      // "Yopish"dan keyin fokus qoladi — input'ga qayta bosilsa, klaviatura yana ochiladi
      onClick: sync,
    },
  };
}
