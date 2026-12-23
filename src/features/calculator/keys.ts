/** Kalkulyator tugmalari ta'rifi. */

export type KeyAction = 'clear' | 'back' | 'equals' | 'fraction' | 'second';

export interface KeyDef {
  /** Tugmadagi yozuv */
  label: string;
  /** Ifodaga qo'shiladigan matn (math.js sintaksisida) */
  insert?: string;
  /** Maxsus amal */
  action?: KeyAction;
  /** Ko'rinish turi */
  variant?: 'num' | 'op' | 'fn' | 'danger' | 'accent';
  /** Ikki ustunni egallaydi */
  wide?: boolean;
  /** Ekran o'quvchilar uchun izoh */
  aria?: string;
  /** "2nd" yoqilganda shu joyda turadigan tugma */
  second?: KeyDef;
}

/**
 * 3 qator × 5 ustun: 21 ta tugma bitta sahifaga sig'maydi, shuning uchun
 * kamroq ishlatiladiganlari "2nd" orqasida. Qolganlari ikkala sahifada bir joyda turadi.
 */
export const SCIENTIFIC_KEYS: KeyDef[] = [
  { label: '2nd', action: 'second', variant: 'fn', aria: 'ikkinchi sahifa: arcsin, arccos, arctg, modul, n!' },
  { label: 'sin', insert: 'sin(', variant: 'fn', aria: 'sinus', second: { label: 'arcsin', insert: 'asin(', variant: 'fn', aria: 'arksinus' } },
  { label: 'cos', insert: 'cos(', variant: 'fn', aria: 'kosinus', second: { label: 'arccos', insert: 'acos(', variant: 'fn', aria: 'arkkosinus' } },
  { label: 'tg', insert: 'tan(', variant: 'fn', aria: 'tangens', second: { label: 'arctg', insert: 'atan(', variant: 'fn', aria: 'arktangens' } },
  { label: 'ctg', insert: 'cot(', variant: 'fn', aria: 'kotangens', second: { label: '|x|', insert: 'abs(', variant: 'fn', aria: 'modul' } },

  { label: 'lg', insert: 'log10(', variant: 'fn', aria: 'o‘nli logarifm' },
  { label: 'ln', insert: 'log(', variant: 'fn', aria: 'natural logarifm' },
  { label: '√', insert: 'sqrt(', variant: 'fn', aria: 'kvadrat ildiz', second: { label: 'ⁿ√', insert: 'nthRoot(', variant: 'fn', aria: 'n-darajali ildiz' } },
  { label: 'x²', insert: '^2', variant: 'fn', aria: 'kvadrat', second: { label: 'n!', insert: '!', variant: 'fn', aria: 'faktorial' } },
  { label: 'xⁿ', insert: '^', variant: 'fn', aria: 'daraja', second: { label: ',', insert: ',', variant: 'fn', aria: 'vergul (argument ajratuvchi)' } },

  { label: '(', insert: '(', variant: 'fn' },
  { label: ')', insert: ')', variant: 'fn' },
  { label: 'π', insert: 'pi', variant: 'fn', aria: 'pi soni' },
  { label: 'e', insert: 'e', variant: 'fn', aria: 'Eyler soni' },
  { label: 'a/b', action: 'fraction', variant: 'fn', aria: 'natijani kasr yoki o‘nli ko‘rinishda ko‘rsatish' },
];

export const MAIN_KEYS: KeyDef[] = [
  { label: 'AC', action: 'clear', variant: 'danger', aria: 'hammasini tozalash' },
  { label: '⌫', action: 'back', variant: 'op', aria: 'oxirgisini o‘chirish' },
  { label: 'Ans', insert: 'Ans', variant: 'op', aria: 'oldingi natija' },
  { label: '÷', insert: '/', variant: 'op', aria: 'bo‘lish' },

  { label: '7', insert: '7', variant: 'num' },
  { label: '8', insert: '8', variant: 'num' },
  { label: '9', insert: '9', variant: 'num' },
  { label: '×', insert: '*', variant: 'op', aria: 'ko‘paytirish' },

  { label: '4', insert: '4', variant: 'num' },
  { label: '5', insert: '5', variant: 'num' },
  { label: '6', insert: '6', variant: 'num' },
  { label: '−', insert: '-', variant: 'op', aria: 'ayirish' },

  { label: '1', insert: '1', variant: 'num' },
  { label: '2', insert: '2', variant: 'num' },
  { label: '3', insert: '3', variant: 'num' },
  { label: '+', insert: '+', variant: 'op', aria: 'qo‘shish' },

  { label: '0', insert: '0', variant: 'num', wide: true },
  { label: '.', insert: '.', variant: 'num', aria: 'o‘nli nuqta' },
  { label: '=', action: 'equals', variant: 'accent', aria: 'hisoblash' },
];

/** Kompyuter klaviaturasi tugmalari → ifoda qismi */
export const KEYBOARD_MAP: Record<string, string> = {
  '0': '0', '1': '1', '2': '2', '3': '3', '4': '4',
  '5': '5', '6': '6', '7': '7', '8': '8', '9': '9',
  '+': '+', '-': '-', '*': '*', '/': '/', '^': '^',
  '(': '(', ')': ')', '.': '.', ',': ',', '!': '!',
};
