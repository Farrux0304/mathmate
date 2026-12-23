import { useMemo, type ComponentType, type ReactNode, type SVGProps } from 'react';
import { version } from '../../../package.json';
import { FeedbackButton } from '../../components/FeedbackButton';
import { CalculatorIcon, GraphIcon, SearchIcon, StepsIcon } from '../../components/icons';
import { getCategory, recentTopics, topicsIn, VISIBLE_CATEGORIES, type CategoryId, type Topic } from '../../content';
import { CALCULATORS, type CalculatorId } from '../search/calculators';
import { search } from '../search/search';
import { ListRow } from './ListRow';

const CALCULATOR_ICONS: Record<CalculatorId, ComponentType<SVGProps<SVGSVGElement>>> = {
  calculator: CalculatorIcon,
  graph: GraphIcon,
  solver: StepsIcon,
};

interface HomePageProps {
  query: string;
  onQuery: (query: string) => void;
  onOpenCategory: (id: CategoryId) => void;
  onOpenTopic: (topicId: string, formulaId?: string) => void;
  onOpenCalculator: (id: CalculatorId) => void;
}

/** Bosh sahifa: qidiruv; so'rov bo'sh bo'lsa — bo'limlar, yangi mavzular va hisoblagichlar */
export function HomePage(props: HomePageProps) {
  const { query, onQuery } = props;
  return (
    <div className="home subj--algebra">
      <form
        className="search search--lg"
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          // Natijalar yozish paytida chiqib turadi — Enter faqat telefon klaviaturasini yopadi
          (document.activeElement as HTMLElement | null)?.blur();
        }}
      >
        <SearchIcon className="search__icon" width={22} height={22} />
        <input
          className="text-input search__input"
          type="search"
          enterKeyHint="search"
          placeholder="Formula, mavzu yoki so‘z qidiring"
          aria-label="Formula, mavzu yoki so‘z qidiring"
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck={false}
          value={query}
          onChange={(e) => onQuery(e.target.value)}
        />
        {query && (
          <button type="button" className="search__clear" onClick={() => onQuery('')} aria-label="Qidiruvni tozalash">
            ×
          </button>
        )}
      </form>

      {query.trim() ? <Results {...props} /> : <Overview {...props} />}
    </div>
  );
}

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="home__group">
      <h2 className="block__title">{title}</h2>
      {children}
    </section>
  );
}

function TopicRow({ topic, onOpen }: { topic: Topic; onOpen: (topicId: string) => void }) {
  const category = getCategory(topic.category);
  return <ListRow icon={<Glyph text={category.glyph} />} title={topic.title} meta={category.title} onClick={() => onOpen(topic.id)} />;
}

const Glyph = ({ text }: { text: string }) => <span className="glyph">{text}</span>;

function Results({ query, onOpenTopic, onOpenCalculator }: HomePageProps) {
  const { topics, formulas, calculators } = useMemo(() => search(query), [query]);
  const total = topics.length + formulas.length + calculators.length;

  return (
    <>
      <p className="visually-hidden" role="status">
        {total ? `${total} ta natija` : 'Hech narsa topilmadi'}
      </p>

      {total === 0 && (
        <div className="soon">
          <span className="soon__icon" aria-hidden>
            <SearchIcon />
          </span>
          <p className="soon__title">Hech narsa topilmadi</p>
          <p className="soon__text">Boshqacha yozib ko‘ring yoki qisqaroq so‘z kiriting.</p>
          <FeedbackButton label="Shu mavzuni so‘rash" />
        </div>
      )}

      {topics.length > 0 && (
        <Group title="Mavzular">
          <ul className="topic-list">
            {topics.map((t) => (
              <TopicRow key={t.id} topic={t} onOpen={onOpenTopic} />
            ))}
          </ul>
        </Group>
      )}

      {formulas.length > 0 && (
        <Group title="Formulalar">
          <ul className="topic-list">
            {formulas.map(({ formula, topic }) => (
              <ListRow
                key={formula.id}
                icon={<Glyph text="∑" />}
                title={formula.name}
                meta={topic.title}
                onClick={() => onOpenTopic(topic.id, formula.id)}
              />
            ))}
          </ul>
        </Group>
      )}

      {calculators.length > 0 && (
        <Group title="Hisoblagichlar">
          <ul className="topic-list">
            {calculators.map((c) => {
              const Icon = CALCULATOR_ICONS[c.id];
              return <ListRow key={c.id} icon={<Icon />} title={c.title} onClick={() => onOpenCalculator(c.id)} />;
            })}
          </ul>
        </Group>
      )}
    </>
  );
}

function Overview({ onOpenCategory, onOpenTopic, onOpenCalculator }: HomePageProps) {
  return (
    <>
      <Group title="Bo‘limlar">
        <div className="category-grid">
          {VISIBLE_CATEGORIES.map((c) => (
            <button key={c.id} type="button" className={`category-card subj--${c.subject}`} onClick={() => onOpenCategory(c.id)}>
              <span className="category-card__glyph" aria-hidden>
                {c.glyph}
              </span>
              <span className="category-card__title">{c.title}</span>
              <span className="category-card__count">{topicsIn(c.id).length} ta mavzu</span>
            </button>
          ))}
        </div>
      </Group>

      <Group title="Yangi qo‘shilganlar">
        <ul className="topic-list">
          {recentTopics().map((t) => (
            <TopicRow key={t.id} topic={t} onOpen={onOpenTopic} />
          ))}
        </ul>
      </Group>

      <Group title="Hisoblagichlar">
        <div className="quick-tools">
          {CALCULATORS.map((c) => {
            const Icon = CALCULATOR_ICONS[c.id];
            return (
              <button key={c.id} type="button" className="quick-tool" onClick={() => onOpenCalculator(c.id)} aria-label={c.title}>
                <Icon />
                <span>{c.short}</span>
              </button>
            );
          })}
        </div>
      </Group>

      <footer className="home__footer">
        <FeedbackButton />
        <p className="app-version">Versiya {version}</p>
      </footer>
    </>
  );
}
