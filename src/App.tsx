import { useEffect, useRef } from 'react';
import { BottomNav } from './components/BottomNav';
import { Header } from './components/Header';
import { KEYBOARD_SLOT_ID } from './components/MathKeyboard';
import { TABS, type TabId } from './features/registry';
import { useSubjectsNav } from './features/subjects/nav';
import { screenKey, screenSubject, screenTitle, Subjects } from './features/subjects/Subjects';
import { useLocalStorage } from './hooks/useLocalStorage';
import { closeKeyboard, useKeyboardOpen } from './hooks/useMathKeyboard';
import { useBackButton } from './hooks/useNative';
import { useTheme } from './hooks/useTheme';

export default function App() {
  const { theme, toggle } = useTheme();
  const [storedTab, setTab] = useLocalStorage<TabId>('mathmate.tab', 'subjects');
  const { screen, open, back } = useSubjectsNav();
  const keyboardOpen = useKeyboardOpen();
  const mainRef = useRef<HTMLElement>(null);

  // Eski versiyadagi bo'limlar (solver, geometry, ...) endi menyuda yo'q — Fanlar ochiladi
  const active = TABS.find((t) => t.id === storedTab) ?? TABS[0];
  const inSubjects = active.id === 'subjects';
  const viewKey = inSubjects ? `subjects:${screenKey(screen)}` : active.id;

  // Yangi ekran har doim tepadan boshlanadi
  useEffect(() => {
    mainRef.current?.scrollTo({ top: 0 });
  }, [viewKey]);

  const selectTab = (id: TabId) => {
    // Fanlar ochiq turganda unga yana bosilsa — Fanlar bosh sahifasiga qaytadi
    if (id === 'subjects' && inSubjects && screen.name !== 'home') open({ name: 'home' });
    setTab(id);
  };

  // Telefonning "orqaga" tugmasi: avval ekran klaviaturasi yopiladi, keyin:
  // Fanlar ichida bir pog'ona orqaga, Kalkulyator/Grafik'dan — Fanlar'ga,
  // Fanlar bosh sahifasida — ilovani yopish (false qaytaramiz)
  useBackButton(() => {
    if (closeKeyboard()) return true;
    if (!inSubjects) {
      setTab('subjects');
      return true;
    }
    if (screen.name !== 'home') {
      back();
      return true;
    }
    return false;
  });

  const ActiveComponent = active.Component;

  return (
    <div className={`app${active.fitScreen ? ' app--fit' : ''}${keyboardOpen ? ' app--kb' : ''}`}>
      <Header
        title={inSubjects ? screenTitle(screen) : active.title}
        theme={theme}
        onToggleTheme={toggle}
        onBack={inSubjects && screen.name !== 'home' ? back : undefined}
        subject={inSubjects ? screenSubject(screen) : undefined}
      />
      <main className="app-main" ref={mainRef}>
        <div className="view" key={viewKey}>
          {inSubjects ? <Subjects screen={screen} open={open} /> : ActiveComponent && <ActiveComponent />}
        </div>
      </main>
      {/* Ekran klaviaturasi shu yerga chiziladi (MathKeyboard) — ochiqligida pastki menyu yashirinadi */}
      <div id={KEYBOARD_SLOT_ID} />
      {!keyboardOpen && <BottomNav items={TABS} activeId={active.id} onSelect={selectTab} />}
    </div>
  );
}
