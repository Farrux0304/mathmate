import { useMemo } from 'react';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { compileFunction } from './compile';
import { GraphCanvas, type Plot } from './GraphCanvas';

const MAX_FUNCTIONS = 3;

/** Tayyor misollar */
const EXAMPLES = ['x^2 - 4', 'sin(x)', '2x + 1', 'sqrt(x)', '1/x'];

interface FnEntry {
  id: string;
  expr: string;
  /** Rang raqami: 1, 2 yoki 3 → CSS o'zgaruvchisi --plot-N */
  color: number;
}

const newId = () => Math.random().toString(36).slice(2, 9);

/** Hali band bo'lmagan birinchi rangni tanlaydi */
function freeColor(list: FnEntry[]): number {
  for (let c = 1; c <= MAX_FUNCTIONS; c++) if (!list.some((f) => f.color === c)) return c;
  return 1;
}

const INITIAL: FnEntry[] = [{ id: 'f1', expr: 'x^2 - 4', color: 1 }];

export function Graph() {
  const [fns, setFns] = useLocalStorage<FnEntry[]>('mathmate.graph.fns', INITIAL);

  const compiled = useMemo(
    () => fns.map((f) => ({ entry: f, result: f.expr.trim() ? compileFunction(f.expr) : null })),
    [fns],
  );

  const plots = useMemo<Plot[]>(
    () =>
      compiled.flatMap(({ entry, result }) =>
        result && result.ok ? [{ id: entry.id, fn: result.fn, colorVar: `--plot-${entry.color}` }] : [],
      ),
    [compiled],
  );

  const update = (id: string, expr: string) => setFns((list) => list.map((f) => (f.id === id ? { ...f, expr } : f)));

  const remove = (id: string) =>
    setFns((list) => {
      const next = list.filter((f) => f.id !== id);
      return next.length ? next : [{ id: newId(), expr: '', color: 1 }];
    });

  const add = (expr = '') =>
    setFns((list) => (list.length >= MAX_FUNCTIONS ? list : [...list, { id: newId(), expr, color: freeColor(list) }]));

  /** Misolni bo'sh qatorga qo'yadi; bo'sh joy bo'lmasa — yangi qator yoki oxirgisining o'rniga */
  const applyExample = (expr: string) =>
    setFns((list) => {
      if (list.some((f) => f.expr.trim() === expr)) return list;
      const empty = list.find((f) => !f.expr.trim());
      if (empty) return list.map((f) => (f.id === empty.id ? { ...f, expr } : f));
      if (list.length < MAX_FUNCTIONS) return [...list, { id: newId(), expr, color: freeColor(list) }];
      return list.map((f, i) => (i === list.length - 1 ? { ...f, expr } : f));
    });

  return (
    <div className="graph">
      <section className="card graph__plot">
        <GraphCanvas plots={plots} />
        <p className="graph__hint muted small">
          Suring — siljitish, ikki barmoq yoki g‘ildirak — kattalashtirish.
        </p>
      </section>

      <section className="card">
        <h2 className="section-title">Funksiyalar</h2>
        <ul className="fn-list">
          {compiled.map(({ entry, result }) => (
            <li key={entry.id} className="fn-row">
              <div className="fn-row__main">
                <span className="fn-row__dot" style={{ background: `var(--plot-${entry.color})` }} aria-hidden />
                <label className="fn-row__label mono" htmlFor={`fn-${entry.id}`}>
                  y =
                </label>
                <input
                  id={`fn-${entry.id}`}
                  className={`text-input mono fn-row__input${result && !result.ok ? ' is-invalid' : ''}`}
                  value={entry.expr}
                  onChange={(e) => update(entry.id, e.target.value)}
                  placeholder="masalan: x^2 - 4"
                  autoComplete="off"
                  autoCapitalize="off"
                  autoCorrect="off"
                  spellCheck={false}
                />
                <button
                  type="button"
                  className="icon-btn icon-btn--sm fn-row__remove"
                  onClick={() => remove(entry.id)}
                  aria-label="Funksiyani o‘chirish"
                  title="O‘chirish"
                >
                  ×
                </button>
              </div>
              {result && !result.ok && <p className="fn-row__error">{result.error}</p>}
            </li>
          ))}
        </ul>

        <button type="button" className="add-fn" onClick={() => add()} disabled={fns.length >= MAX_FUNCTIONS}>
          {fns.length >= MAX_FUNCTIONS ? 'Ko‘pi bilan 3 ta funksiya' : '+ Funksiya qo‘shish'}
        </button>

        <div className="examples">
          <span className="muted small">Misollar:</span>
          {EXAMPLES.map((ex) => (
            <button key={ex} type="button" className="chip chip--btn mono" onClick={() => applyExample(ex)}>
              {ex}
            </button>
          ))}
        </div>

        <p className="muted small graph__syntax">
          Belgilar: <code>^</code> daraja, <code>sqrt()</code> ildiz, <code>sin cos tan</code>, <code>log</code> (ln),{' '}
          <code>abs()</code> modul, <code>pi</code>. Ko‘paytirish belgisini tushirish mumkin: <code>2x</code>.
        </p>
      </section>
    </div>
  );
}
