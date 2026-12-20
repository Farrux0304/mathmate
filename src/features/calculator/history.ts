export const HISTORY_KEY = 'mathmate.calc.history';
export const HISTORY_LIMIT = 20;

export interface HistoryItem {
  id: string;
  /** math.js sintaksisidagi ifoda */
  expr: string;
  /** Ifodaning LaTeX ko'rinishi */
  exprTex: string;
  /** Natija LaTeX'da */
  resultTex: string;
  /** Natija oddiy matnda */
  resultText: string;
  at: number;
}

/** Yangi yozuvni boshiga qo'shadi va ro'yxatni 20 ta bilan cheklaydi. */
export function pushHistory(list: HistoryItem[], item: Omit<HistoryItem, 'id' | 'at'>): HistoryItem[] {
  const entry: HistoryItem = {
    ...item,
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    at: Date.now(),
  };
  return [entry, ...list].slice(0, HISTORY_LIMIT);
}
