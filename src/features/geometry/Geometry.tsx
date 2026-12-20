import { useMemo, useState, type FormEvent } from 'react';
import { MathView } from '../../components/MathView';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { Diagram } from './Diagram';
import { parseNum } from './helpers';
import { ShapeIcon } from './ShapeIcon';
import { SHAPES } from './shapes';
import { GeometryError, type GeoSolution, type Values } from './types';

type Inputs = Record<string, Record<string, string>>;

export function Geometry() {
  const [shapeId, setShapeId] = useLocalStorage<string>('mathmate.geo.shape', SHAPES[0].id);
  const [modeIds, setModeIds] = useLocalStorage<Record<string, string>>('mathmate.geo.modes', {});
  const [inputs, setInputs] = useLocalStorage<Inputs>('mathmate.geo.inputs', {});
  const [solution, setSolution] = useState<GeoSolution | null>(null);
  const [error, setError] = useState<string | null>(null);

  const shape = SHAPES.find((s) => s.id === shapeId) ?? SHAPES[0];
  const mode = shape.modes.find((m) => m.id === modeIds[shape.id]) ?? shape.modes[0];
  const shapeInputs = inputs[shape.id] ?? {};

  const resetResult = () => {
    setSolution(null);
    setError(null);
  };

  const selectShape = (id: string) => {
    setShapeId(id);
    resetResult();
  };

  const selectMode = (id: string) => {
    setModeIds((m) => ({ ...m, [shape.id]: id }));
    resetResult();
  };

  const setField = (key: string, value: string) => {
    setInputs((all) => ({ ...all, [shape.id]: { ...(all[shape.id] ?? {}), [key]: value } }));
    resetResult();
  };

  const clearFields = () => {
    setInputs((all) => ({ ...all, [shape.id]: {} }));
    resetResult();
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    try {
      const values: Values = {};
      for (const f of mode.fields) {
        const raw = shapeInputs[f.key] ?? '';
        if (f.optional && !raw.trim()) continue;
        values[f.key] = parseNum(raw, f.label.split(' — ')[0]);
      }
      setSolution(mode.compute(values));
      setError(null);
    } catch (err) {
      setSolution(null);
      setError(
        err instanceof GeometryError
          ? err.message
          : 'Hisoblab bo‘lmadi — sonlar juda katta yoki juda ko‘p xonali bo‘lishi mumkin.',
      );
    }
  };

  /** Chizma uchun: to'g'ri kiritilgan qiymatlar (xatolilari e'tiborga olinmaydi) */
  const diagram = useMemo(() => {
    const nums: Record<string, number | undefined> = {};
    const text: Record<string, string> = {};
    for (const f of mode.fields) {
      const raw = shapeInputs[f.key] ?? '';
      try {
        const n = parseNum(raw, f.key);
        nums[f.key] = n.value.toNumber();
        text[f.key] = `${f.key} = ${n.raw}`;
      } catch {
        const found = solution?.found?.[f.key];
        if (found) {
          nums[f.key] = found.value;
          text[f.key] = `${f.key} = ${found.text}`;
        } else {
          text[f.key] = f.optional && shape.id === 'right-triangle' ? `${f.key} = ?` : f.key;
        }
      }
    }
    return shape.diagram({ nums, text, mode: mode.id });
  }, [shape, mode, shapeInputs, solution]);

  return (
    <div className="geo">
      <section className="geo-shapes" aria-label="Shaklni tanlang">
        {SHAPES.map((s) => (
          <button
            key={s.id}
            type="button"
            className={`geo-card${s.id === shape.id ? ' is-active' : ''}`}
            aria-pressed={s.id === shape.id}
            onClick={() => selectShape(s.id)}
          >
            <ShapeIcon id={s.id} />
            <span className="geo-card__name">{s.name}</span>
          </button>
        ))}
      </section>

      <section className="card">
        <h2 className="section-title">{shape.name}</h2>

        {shape.modes.length > 1 && (
          <div className="seg seg--full geo-modes" role="tablist" aria-label="Berilganlar turi">
            {shape.modes.map((m) => (
              <button
                key={m.id}
                type="button"
                role="tab"
                aria-selected={m.id === mode.id}
                className={m.id === mode.id ? 'is-active' : ''}
                onClick={() => selectMode(m.id)}
              >
                {m.label}
              </button>
            ))}
          </div>
        )}

        <div className="geo-diagram-wrap">
          <Diagram spec={diagram} title={shape.name} />
        </div>

        <form className="geo-form" onSubmit={onSubmit} noValidate>
          <div className="geo-fields">
            {mode.fields.map((f) => (
              <label key={f.key} className="geo-field">
                <span className="geo-field__label">
                  {f.label}
                  {f.optional && <span className="muted"> (ixtiyoriy)</span>}
                </span>
                <input
                  className="text-input"
                  inputMode="decimal"
                  autoComplete="off"
                  value={shapeInputs[f.key] ?? ''}
                  placeholder={f.placeholder}
                  onChange={(e) => setField(f.key, e.target.value)}
                />
              </label>
            ))}
          </div>
          {shape.id === 'right-triangle' && (
            <p className="muted small geo-hint">Ikki tomonni kiriting — uchinchisi bo‘sh qolsin, u topiladi.</p>
          )}
          <div className="geo-actions">
            <button type="submit" className="btn btn--primary geo-actions__main">
              Hisoblash
            </button>
            <button type="button" className="btn geo-actions__clear" onClick={clearFields}>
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

      {solution && (
        <section className="card solution" aria-live="polite">
          <div className="solution__head">
            <span className="chip chip--accent">{solution.title}</span>
          </div>
          <div className="solution__problem">
            <span className="muted small">Berilgan: </span>
            <MathView tex={solution.problemTex} />
          </div>

          <ol className="steps">
            {solution.steps.map((s, i) => (
              <li key={i} className="step">
                <span className="step__num">{i + 1}</span>
                <div className="step__body">
                  <div className="step__math">
                    <MathView tex={s.tex} block />
                  </div>
                  <p className="step__note">{s.note}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="answer">
            <div className="answer__label">Javob</div>
            <ul className="geo-answers">
              {solution.answers.map((a) => (
                <li key={a.label} className="geo-answer">
                  <span className="geo-answer__name">{a.label}</span>
                  <span className="geo-answer__value">
                    <MathView tex={a.tex} />
                    {a.approx && <span className="geo-answer__approx">≈ {a.approx}</span>}
                  </span>
                </li>
              ))}
            </ul>
            {solution.notes?.map((n) => (
              <div key={n} className="answer__extra">
                {n}
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
