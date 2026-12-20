import type { Theme } from '../hooks/useTheme';
import { MoonIcon, SunIcon } from './icons';

interface HeaderProps {
  title: string;
  theme: Theme;
  onToggleTheme: () => void;
}

export function Header({ title, theme, onToggleTheme }: HeaderProps) {
  return (
    <header className="app-header">
      <div className="app-header__brand">
        <span className="app-header__logo" aria-hidden>∑</span>
        <div>
          <div className="app-header__name">MathMate</div>
          <div className="app-header__title">{title}</div>
        </div>
      </div>
      <button
        type="button"
        className="icon-btn"
        onClick={onToggleTheme}
        aria-label={theme === 'dark' ? 'Yorug‘ rejimga o‘tish' : 'Qorong‘i rejimga o‘tish'}
        title={theme === 'dark' ? 'Yorug‘ rejim' : 'Qorong‘i rejim'}
      >
        {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
      </button>
    </header>
  );
}
