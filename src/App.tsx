import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { FEATURES } from './features/registry';
import { useTheme } from './hooks/useTheme';
import { useLocalStorage } from './hooks/useLocalStorage';

export default function App() {
  const { theme, toggle } = useTheme();
  const [activeId, setActiveId] = useLocalStorage<string>('mathmate.tab', FEATURES[0].id);

  const active = FEATURES.find((f) => f.id === activeId) ?? FEATURES[0];
  const ActiveComponent = active.Component;

  return (
    <div className="app">
      <Header title={active.title} theme={theme} onToggleTheme={toggle} />
      <main className="app-main" key={active.id}>
        <ActiveComponent />
      </main>
      <BottomNav items={FEATURES} activeId={active.id} onSelect={setActiveId} />
    </div>
  );
}
