import { useCallback, useEffect, useState } from 'react';
import { findTopic, getSubject, type SubjectId } from '../../content';

/** Fanlar bo'limi ichidagi ekranlar */
export type Screen =
  | { name: 'home' }
  | { name: 'subject'; subjectId: SubjectId }
  | { name: 'topic'; subjectId: SubjectId; topicId: string }
  | { name: 'formulas' };

interface HistoryState {
  mathmate: true;
  screen: Screen;
  /** Ilova ichidagi chuqurlik: 0 — birinchi ochilgan ekran */
  depth: number;
}

const HOME: Screen = { name: 'home' };

function isValid(screen: Screen): boolean {
  if (screen.name === 'subject') return !!getSubject(screen.subjectId);
  if (screen.name === 'topic') return !!findTopic(screen.subjectId, screen.topicId);
  return true;
}

function readState(): HistoryState | null {
  const st = window.history.state as HistoryState | null;
  return st && st.mathmate && isValid(st.screen) ? st : null;
}

/** Bir pog'ona yuqoridagi ekran */
function parentOf(screen: Screen): Screen {
  if (screen.name === 'topic') return { name: 'subject', subjectId: screen.subjectId };
  return HOME;
}

/**
 * Fanlar bo'limi navigatsiyasi. Brauzer tarixidan foydalanadi:
 * telefondagi "orqaga" tugmasi ham bir pog'ona orqaga qaytaradi.
 */
export function useSubjectsNav() {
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
