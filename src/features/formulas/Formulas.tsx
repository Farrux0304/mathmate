import { useMemo, useState } from 'react';
import { SearchIcon } from '../../components/icons';
import { FormulaCard } from './FormulaCard';
import { FORMULAS, TOPIC_LABELS, TOPIC_ORDER, type FormulaTopic } from './data';

type Filter = 'all' | FormulaTopic;

export function Formulas({ initialFilter = 'all' }: { initialFilter?: Filter } = {}) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<Filter>(initialFilter);

  const groups = useMemo(() => {
    const q = query.trim().toLowerCase();
    const visible = FORMULAS.filter(
      (f) =>
        (filter === 'all' || f.topic === filter) &&
        (!q || f.name.toLowerCase().includes(q) || f.description.toLowerCase().includes(q)),
    );
    return TOPIC_ORDER.map((topic) => ({
      topic,
      items: visible.filter((f) => f.topic === topic),
    })).filter((g) => g.items.length > 0);
  }, [query, filter]);

  const filters: Filter[] = ['all', ...TOPIC_ORDER];

  return (
    <div className="formulas">
      <div className="search">
        <SearchIcon className="search__icon" width={18} height={18} />
        <input
          className="text-input search__input"
          type="search"
          placeholder="Formulani qidirish…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Formulani qidirish"
        />
      </div>

      <div className="seg seg--full" role="tablist" aria-label="Mavzu">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            role="tab"
            aria-selected={filter === f}
            className={filter === f ? 'is-active' : ''}
            onClick={() => setFilter(f)}
          >
            {f === 'all' ? 'Hammasi' : TOPIC_LABELS[f]}
          </button>
        ))}
      </div>

      {groups.length === 0 && <p className="muted center">Hech narsa topilmadi.</p>}

      {groups.map((g) => (
        <section key={g.topic} className="formula-group">
          <h2 className="section-title">{TOPIC_LABELS[g.topic]}</h2>
          {g.items.map((f) => (
            <FormulaCard key={f.id} formula={f} />
          ))}
        </section>
      ))}
    </div>
  );
}
