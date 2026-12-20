import { useEffect } from 'react';
import { applySystemBars } from './useNative';
import { useLocalStorage } from './useLocalStorage';

export type Theme = 'light' | 'dark';

function systemTheme(): Theme {
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

/** Qorong'i / yorug' rejim. Tanlov localStorage'da saqlanadi. */
export function useTheme() {
  const [theme, setTheme] = useLocalStorage<Theme>('mathmate.theme', systemTheme());

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    const meta = document.querySelector('meta[name="theme-color"]');
    meta?.setAttribute('content', theme === 'dark' ? '#1F1B17' : '#FBF6EE');
    // Telefonda status bar rangini ham moslaymiz
    void applySystemBars(theme);
  }, [theme]);

  const toggle = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'));

  return { theme, toggle };
}
