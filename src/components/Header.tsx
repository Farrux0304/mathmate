import type { Theme } from '../hooks/useTheme';
import { ArrowLeftIcon, MoonIcon, SunIcon } from './icons';

interface HeaderProps {
  title: string;
  theme: Theme;
  onToggleTheme: () => void;
  /** Berilsa — logotip o'rniga "orqaga" tugmasi chiqadi */
  onBack?: () => void;
  /** Fan rangi uchun: algebra | geometry | physics */
  subject?: string;
}

export function Header({ title, theme, onToggleTheme, onBack, subject }: HeaderProps) {
  return (
    <header className={`app-header${subject ? ` subj--${subject}` : ''}`}>
      <div className="app-header__brand">
        {onBack ? (
          <button type="button" className="icon-btn app-header__back" onClick={onBack} aria-label="Orqaga">
            <ArrowLeftIcon />
          </button>
        ) : (
          <span className="app-header__logo" aria-hidden>
            ∑
          </span>
        )}
        <div className="app-header__text">
          <div className="app-header__name">{onBack ? title : 'MathMate'}</div>
          {!onBack && <div className="app-header__title">{title}</div>}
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
