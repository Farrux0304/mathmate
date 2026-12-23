import { useEffect, useRef, useState } from 'react';
import { BottomNav } from './components/BottomNav';
import { Header } from './components/Header';
import { KEYBOARD_SLOT_ID } from './components/MathKeyboard';
import { Browse, screenKey, screenSubject, screenTitle } from './features/browse/Browse';
import { useBrowseNav } from './features/browse/nav';
import { TABS, type TabId } from './features/registry';
import { useLocalStorage } from './hooks/useLocalStorage';
import { closeKeyboard, useKeyboardOpen } from './hooks/useMathKeyboard';
import { useBackButton } from './hooks/useNative';
import { useTheme } from './hooks/useTheme';

export default function App() {
  const { theme, toggle } = useTheme();
  const [storedTab, setTab] = useLocalStorage<TabId>('mathmate.tab', 'search');
  const { screen, open, back } = useBrowseNav();
  /** Qidiruv matni shu yerda: natijadan sahifaga o'tib qaytganda saqlanib qoladi */
  const [query, setQuery] = useState('');
  const keyboardOpen = useKeyboardOpen();
  const mainRef = useRef<HTMLElement>(null);

  // Eski versiyadagi bo'limlar (subjects, solver, geometry, ...) endi menyuda yo'q — Qidiruv ochiladi
  const active = TABS.find((t) => t.id === storedTab) ?? TABS[0];
  const inSearch = active.id === 'search';
  const viewKey = inSearch ? `search:${screenKey(screen)}` : active.id;

  // Yangi ekran tepadan boshlanadi; formula tanlangan bo'lsa, joyini TopicPage o'zi topadi
  const opensAtFormula = inSearch && screen.name === 'topic' && !!screen.formulaId;
  useEffect(() => {
    if (!opensAtFormula) mainRef.current?.scrollTo({ top: 0 });
  }, [viewKey, opensAtFormula]);

  const selectTab = (id: TabId) => {
    // Qidiruv ochiq turganda unga yana bosilsa — bosh sahifa bo'sh qidiruv bilan ochiladi
    if (id === 'search' && inSearch) {
      setQuery('');
      if (screen.name !== 'home') open({ name: 'home' });
    }
    setTab(id);
  };

  // Telefonning "orqaga" tugmasi: avval ekran klaviaturasi yopiladi, keyin:
  // Kalkulyator/Grafik'dan — Qidiruv'ga, Qidiruv ichida — bir pog'ona orqaga,
  // bosh sahifada — avval qidiruv matni tozalanadi, u bo'sh bo'lsa ilova yopiladi (false qaytaramiz)
  useBackButton(() => {
    if (closeKeyboard()) return true;
    if (!inSearch) {
      setTab('search');
      return true;
    }
    if (screen.name !== 'home') {
      back();
      return true;
    }
    if (query) {
      setQuery('');
      return true;
    }
    return false;
  });

  const ActiveComponent = active.Component;

  return (
    <div className={`app${active.fitScreen ? ' app--fit' : ''}${keyboardOpen ? ' app--kb' : ''}`}>
      <Header
        title={inSearch ? screenTitle(screen) : active.title}
        theme={theme}
        onToggleTheme={toggle}
        onBack={inSearch && screen.name !== 'home' ? back : undefined}
        subject={inSearch ? screenSubject(screen) : undefined}
      />
      <main className="app-main" ref={mainRef}>
        <div className="view" key={viewKey}>
          {inSearch ? (
            <Browse screen={screen} open={open} onOpenTab={setTab} query={query} onQuery={setQuery} />
          ) : (
            ActiveComponent && <ActiveComponent />
          )}
        </div>
      </main>
      {/* Ekran klaviaturasi shu yerga chiziladi (MathKeyboard) — ochiqligida pastki menyu yashirinadi */}
      <div id={KEYBOARD_SLOT_ID} />
      {!keyboardOpen && <BottomNav items={TABS} activeId={active.id} onSelect={selectTab} />}
    </div>
  );
}
