import { useState, type FormEvent } from 'react';
import { MathView } from '../../components/MathView';
import { SolutionView } from '../../components/SolutionView';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { Fraction } from '../../utils/fraction';
import { Scheme } from './Scheme';
import { solvePhysics, type FieldInput, type PhysicsSolution } from './solve';
import { TOPICS } from './topics';
import { PhysicsError } from './types';
import { UNITS } from './units';

type GChoice = '9.8' | '10';
const G_VALUES: Record<GChoice, Fraction> = { '9.8': new Fraction(49, 5), '10': new Fraction(10) };

interface PhysicsProps {
  /** Faqat shu bo'limlarni ko'rsatish (topics.ts dagi id lar). Berilmasa — hammasi. */
  only?: string[];
}

export function Physics({ only }: PhysicsProps = {}) {
  const visibleTopics = only?.length ? TOPICS.filter((t) => only.includes(t.id)) : TOPICS;
  const topicList = visibleTopics.length ? visibleTopics : TOPICS;
  const [topicId, setTopicId] = useLocalStorage<string>('mathmate.phys.topic', TOPICS[0].id);
  const [formulaIds, setFormulaIds] = useLocalStorage<Record<string, string>>('mathmate.phys.formula', {});
  const [inputs, setInputs] = useLocalStorage<Record<string, Record<string, FieldInput>>>('mathmate.phys.inputs', {});
  const [gChoice, setGChoice] = useLocalStorage<GChoice>('mathmate.phys.g', '9.8');
  const [solution, setSolution] = useState<PhysicsSolution | null>(null);
  const [error, setError] = useState<string | null>(null);

  const topic = topicList.find((t) => t.id === topicId) ?? topicList[0];
  const formula = topic.formulas.find((f) => f.id === formulaIds[topic.id]) ?? topic.formulas[0];
  const values = inputs[formula.id] ?? {};

  const reset = () => {
    setSolution(null);
    setError(null);
  };

  const update = (key: string, patch: Partial<FieldInput>) => {
    setInputs((all) => {
      const cur = all[formula.id] ?? {};
      const prev = cur[key] ?? { raw: '', unit: '' };
      return { ...all, [formula.id]: { ...cur, [key]: { ...prev, ...patch } } };
    });
    reset();
  };

  const clearAll = () => {
    setInputs((all) => ({ ...all, [formula.id]: {} }));
    reset();
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    try {
      setSolution(solvePhysics(formula, values, G_VALUES[gChoice]));
      setError(null);
    } catch (err) {
      setSolution(null);
      setError(
        err instanceof PhysicsError ? err.message : 'Hisoblab bo‘lmadi — sonlar juda katta yoki juda ko‘p xonali bo‘lishi mumkin.',
      );
    }
  };

  return (
    <div className="phys">
      <section className="phys-topics" aria-label="Mavzuni tanlang">
        {topicList.map((t) => (
          <button
            key={t.id}
            type="button"
            className={`phys-card${t.id === topic.id ? ' is-active' : ''}`}
            aria-pressed={t.id === topic.id}
            onClick={() => {
              setTopicId(t.id);
              reset();
            }}
          >
            <span className="phys-card__name">{t.name}</span>
            <span className="phys-card__tex">
              <MathView tex={t.formulas[0].tex} />
            </span>
          </button>
        ))}
      </section>

      <section className="card">
        <h2 className="section-title">{topic.name}</h2>

        {topic.formulas.length > 1 && (
          <div className="seg seg--full phys-formulas" role="tablist" aria-label="Formulani tanlang">
            {topic.formulas.map((f) => (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={f.id === formula.id}
                className={f.id === formula.id ? 'is-active' : ''}
                onClick={() => {
                  setFormulaIds((m) => ({ ...m, [topic.id]: f.id }));
                  reset();
                }}
              >
                <MathView tex={f.tex} />
              </button>
            ))}
          </div>
        )}

        <div className="phys-scheme-wrap">
          <Scheme id={topic.id} title={topic.name} />
        </div>

        <div className="phys-formula">
          <MathView tex={formula.tex} block />
        </div>

        {formula.usesG && (
          <div className="phys-g">
            <span className="muted small">Erkin tushish tezlanishi:</span>
            <div className="seg" role="group" aria-label="g qiymati">
              {(['9.8', '10'] as GChoice[]).map((c) => (
                <button
                  key={c}
                  type="button"
                  className={gChoice === c ? 'is-active' : ''}
                  onClick={() => {
                    setGChoice(c);
                    reset();
                  }}
                >
                  g = {c.replace('.', ',')} m/s²
                </button>
              ))}
            </div>
          </div>
        )}

        <form className="phys-form" onSubmit={onSubmit} noValidate>
          <p className="muted small phys-hint">Topiladigan kattalikni bo‘sh qoldiring, qolganlarini to‘ldiring.</p>
          <div className="phys-fields">
            {formula.quantities.map((q) => {
              const v = values[q.key] ?? { raw: '', unit: '' };
              const units = UNITS[q.dim];
              const isEmpty = !v.raw.trim();
              return (
                <div key={q.key} className={`phys-field${isEmpty ? ' is-unknown' : ''}`}>
                  <label className="phys-field__label" htmlFor={`ph-${formula.id}-${q.key}`}>
                    <MathView tex={q.sym} /> — {q.name}
                  </label>
                  <div className="phys-field__row">
                    <input
                      id={`ph-${formula.id}-${q.key}`}
                      className="text-input"
                      inputMode="decimal"
                      autoComplete="off"
                      value={v.raw}
                      placeholder="? (topiladi)"
                      onChange={(e) => update(q.key, { raw: e.target.value })}
                    />
                    <select
                      className="unit-select"
                      value={v.unit || units[0].id}
                      onChange={(e) => update(q.key, { unit: e.target.value })}
                      aria-label={`${q.name} birligi`}
                      disabled={units.length === 1}
                    >
                      {units.map((u) => (
                        <option key={u.id} value={u.id}>
                          {u.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="geo-actions">
            <button type="submit" className="btn btn--primary geo-actions__main">
              Hisoblash
            </button>
            <button type="button" className="btn geo-actions__clear" onClick={clearAll}>
              Tozalash
            </button>
          </div>
        </form>
      </section>

      {error && (
        <section className="card card--error" role="alert">
          {error}
        </section>
      )}

      {solution && <SolutionView solution={solution} />}
    </div>
  );
}
