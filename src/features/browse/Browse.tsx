import { findTopic, getCategory } from '../../content';
import type { CalculatorId } from '../search/calculators';
import { Solver } from '../solver/Solver';
import { CategoryPage } from './CategoryPage';
import { HomePage } from './HomePage';
import type { Screen } from './nav';
import { TopicPage } from './TopicPage';

interface BrowseProps {
  screen: Screen;
  open: (screen: Screen) => void;
  /** Kalkulyator va Grafik pastki menyuda — ularga App o'tkazadi */
  onOpenTab: (id: Exclude<CalculatorId, 'solver'>) => void;
  query: string;
  onQuery: (query: string) => void;
}

/** "Qidiruv" bo'limi: joriy ekranni chizadi */
export function Browse({ screen, open, onOpenTab, query, onQuery }: BrowseProps) {
  if (screen.name === 'category') {
    return <CategoryPage categoryId={screen.categoryId} onOpenTopic={(topicId) => open({ name: 'topic', topicId })} />;
  }

  if (screen.name === 'topic') {
    const topic = findTopic(screen.topicId);
    if (topic) return <TopicPage topic={topic} formulaId={screen.formulaId} />;
  }

  if (screen.name === 'solver') return <Solver />;

  return (
    <HomePage
      query={query}
      onQuery={onQuery}
      onOpenCategory={(categoryId) => open({ name: 'category', categoryId })}
      onOpenTopic={(topicId, formulaId) => open({ name: 'topic', topicId, formulaId })}
      onOpenCalculator={(id) => (id === 'solver' ? open({ name: 'solver' }) : onOpenTab(id))}
    />
  );
}

/** Ekran tegishli bo'lgan bo'lim (bosh sahifa va yechuvchida yo'q) */
function categoryOf(screen: Screen) {
  if (screen.name === 'category') return getCategory(screen.categoryId);
  const topic = screen.name === 'topic' ? findTopic(screen.topicId) : undefined;
  return topic && getCategory(topic.category);
}

/** Sarlavhada ko'rsatiladigan nom */
export function screenTitle(screen: Screen): string {
  if (screen.name === 'solver') return 'Yechuvchi';
  if (screen.name === 'category') return 'Bo‘lim';
  return categoryOf(screen)?.title ?? 'Qidiruv';
}

/** Sarlavha belgisi rangi */
export function screenSubject(screen: Screen): string | undefined {
  return categoryOf(screen)?.subject;
}

export function screenKey(screen: Screen): string {
  if (screen.name === 'category') return `c:${screen.categoryId}`;
  if (screen.name === 'topic') return `t:${screen.topicId}`;
  return screen.name;
}
