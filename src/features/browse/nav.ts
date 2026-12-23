import { useCallback, useEffect, useState } from 'react';
import { findTopic, VISIBLE_CATEGORIES, type CategoryId } from '../../content';

/** "Qidiruv" bo'limi ichidagi ekranlar */
export type Screen =
  | { name: 'home' }
  | { name: 'category'; categoryId: CategoryId }
  /** formulaId berilsa, sahifa shu formula kartasida ochiladi */
  | { name: 'topic'; topicId: string; formulaId?: string }
  | { name: 'solver' };

interface HistoryState {
  mathmate: true;
  screen: Screen;
  /** Ilova ichidagi chuqurlik: 0 — birinchi ochilgan ekran */
  depth: number;
}

const HOME: Screen = { name: 'home' };

/** Brauzer tarixida eski versiya ekranlari yoki yashirilgan mavzular qolgan bo'lishi mumkin */
function isValid(screen: Screen): boolean {
  switch (screen.name) {
    case 'home':
    case 'solver':
      return true;
    case 'category':
      return VISIBLE_CATEGORIES.some((c) => c.id === screen.categoryId);
    case 'topic':
      return !!findTopic(screen.topicId);
    default:
      return false;
  }
}

function readState(): HistoryState | null {
  const st = window.history.state as HistoryState | null;
  return st && st.mathmate && isValid(st.screen) ? st : null;
}

/** Bir pog'ona yuqoridagi ekran */
function parentOf(screen: Screen): Screen {
  const topic = screen.name === 'topic' ? findTopic(screen.topicId) : undefined;
  return topic ? { name: 'category', categoryId: topic.category } : HOME;
}

/**
 * "Qidiruv" bo'limi navigatsiyasi. Brauzer tarixidan foydalanadi:
 * telefondagi "orqaga" tugmasi ham bir pog'ona orqaga qaytaradi.
 */
export function useBrowseNav() {
  const [screen, setScreen] = useState<Screen>(() => readState()?.screen ?? HOME);

  useEffect(() => {
    if (!readState()) window.history.replaceState({ mathmate: true, screen: HOME, depth: 0 } satisfies HistoryState, '');
    const onPop = () => setScreen(readState()?.screen ?? HOME);
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const open = useCallback((next: Screen) => {
    const depth = (readState()?.depth ?? 0) + 1;
    window.history.pushState({ mathmate: true, screen: next, depth } satisfies HistoryState, '');
    setScreen(next);
  }, []);

  const back = useCallback(() => {
    const st = readState();
    if (st && st.depth > 0) {
      window.history.back();
    } else {
      // Sahifa to'g'ridan-to'g'ri ichki ekranda qayta yuklangan bo'lsa — tarixdan chiqib ketmaslik uchun
      const parent = parentOf(screen);
      window.history.replaceState({ mathmate: true, screen: parent, depth: 0 } satisfies HistoryState, '');
      setScreen(parent);
    }
  }, [screen]);

  return { screen, open, back };
}
