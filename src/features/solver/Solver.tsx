import { useRef, useState, type FormEvent } from 'react';
import { MathView } from '../../components/MathView';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { StepFigure } from './Figures';
import { EXAMPLES, MODE_LABELS, solve, SolveError, type Solution, type SolveMode } from './index';

const HELPER_KEYS: Array<{ label: string; insert: string }> = [
  { label: 'x', insert: 'x' },
  { label: 'x²', insert: 'x^2' },
  { label: '√', insert: '√' },
  { label: '=', insert: ' = ' },
  { label: '(', insert: '(' },
  { label: ')', insert: ')' },
  { label: '+', insert: ' + ' },
  { label: '−', insert: ' - ' },
  { label: '/', insert: '/' },
];

/** Tengsizlik belgilari — Avto va Tengsizlik rejimlarida ko'rinadi */
const INEQUALITY_KEYS: Array<{ label: string; insert: string }> = [
  { label: '>', insert: ' > ' },
  { label: '<', insert: ' < ' },
  { label: '≥', insert: ' >= ' },
  { label: '≤', insert: ' <= ' },
];

const MODES: SolveMode[] = ['auto', 'linear', 'quadratic', 'inequality', 'sqrt'];

export function Solver() {
  const [input, setInput] = useLocalStorage<string>('mathmate.solver.input', '');
  const [mode, setMode] = useLocalStorage<SolveMode>('mathmate.solver.mode', 'auto');
  const [solution, setSolution] = useState<Solution | null>(null);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const run = (text = input, m = mode) => {
    try {
      setSolution(solve(text, m));
      setError(null);
    } catch (e) {
      setSolution(null);
      setError(e instanceof SolveError ? e.message : 'Masalani tushunib bo‘lmadi. Yozilishini tekshiring.');
    }
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    run();
  };

  const insertAtCursor = (text: string) => {
    const el = inputRef.current;
    if (!el) {
      setInput((v) => v + text);
      return;
    }
    const start = el.selectionStart ?? input.length;
    const end = el.selectionEnd ?? input.length;
    const next = input.slice(0, start) + text + input.slice(end);
    setInput(next);
    requestAnimationFrame(() => {
      el.focus();
      const pos = start + text.length;
      el.setSelectionRange(pos, pos);
    });
  };

  const pickExample = (ex: string) => {
    setInput(ex);
    run(ex, mode);
  };

  const examples =
    mode === 'auto' ? [EXAMPLES.linear[0], EXAMPLES.quadratic[0], EXAMPLES.inequality[0], EXAMPLES.sqrt[0]] : EXAMPLES[mode];
  const keys =
    mode === 'auto' || mode === 'inequality'
      ? [...HELPER_KEYS.filter((k) => mode === 'auto' || k.label !== '='), ...INEQUALITY_KEYS]
      : HELPER_KEYS;
  const placeholder =
    mode === 'sqrt' ? 'Masalan: √72' : mode === 'inequality' ? 'Masalan: x^2 - 5x + 6 > 0' : 'Masalan: 3x + 5 = 20';

  return (
    <div className="solver">
      <section className="card">
        <div className="seg seg--full seg--wrap" role="tablist" aria-label="Masala turi">
          {MODES.map((m) => (
            <button
              key={m}
              type="button"
              role="tab"
              aria-selected={mode === m}
              className={mode === m ? 'is-active' : ''}
              onClick={() => {
                setMode(m);
                setSolution(null);
                setError(null);
              }}
            >
              {MODE_LABELS[m]}
            </button>
          ))}
        </div>

        <form className="solver__form" onSubmit={onSubmit}>
          <label className="visually-hidden" htmlFor="solver-input">
            Tenglama yoki ifoda
          </label>
          <input
            id="solver-input"
            ref={inputRef}
            className="text-input mono"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={placeholder}
            autoComplete="off"
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck={false}
            inputMode="text"
          />
          <button type="submit" className="btn btn--primary">
            Yechish
          </button>
        </form>

        <div className="helper-keys" aria-label="Yordamchi belgilar">
          {keys.map((k) => (
            <button key={k.label} type="button" className="helper-key" onClick={() => insertAtCursor(k.insert)}>
              {k.label}
            </button>
          ))}
          <button type="button" className="helper-key helper-key--danger" onClick={() => setInput('')}>
            Tozalash
          </button>
        </div>

        <div className="examples">
          <span className="muted small">Misollar:</span>
          {examples.map((ex) => (
            <button key={ex} type="button" className="chip chip--btn mono" onClick={() => pickExample(ex)}>
              {ex}
            </button>
          ))}
        </div>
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
            <MathView tex={solution.problemTex} block />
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
                  {s.figure && <StepFigure figure={s.figure} />}
                </div>
              </li>
            ))}
          </ol>

          <div className="answer">
            <div className="answer__label">Javob</div>
            {solution.kind === 'inequality' ? (
              // Tengsizlik javobi uzun bo'lishi mumkin — qator ∪ belgisidan keyin o'raladi
              <div className="answer__wrap">
                <MathView tex={solution.answerTex} />
              </div>
            ) : (
              <MathView tex={solution.answerTex} block />
            )}
            {solution.extra && <div className="answer__extra">{solution.extra}</div>}
          </div>
        </section>
      )}

      {!solution && !error && (
        <section className="card tips">
          <h2 className="section-title">Qanday yoziladi?</h2>
          <ul className="tips__list">
            <li>
              Chiziqli: <code>3x + 5 = 20</code>, <code>2(x − 3) = x + 4</code>
            </li>
            <li>
              Kvadrat: <code>x^2 − 5x + 6 = 0</code> (yoki <code>x²</code>)
            </li>
            <li>
              Tengsizlik: <code>x^2 − 5x + 6 &gt; 0</code>, <code>−2x + 6 &lt; 0</code>, <code>x^2 ≤ 4</code> (≥ uchun{' '}
              <code>&gt;=</code>, ≤ uchun <code>&lt;=</code> yozish ham mumkin)
            </li>
            <li>
              Ildiz: <code>√72</code>, <code>3√50</code>, <code>sqrt(18)</code>
            </li>
            <li>Ko‘paytirish belgisini tushirib qoldirish mumkin: <code>2x</code> = <code>2*x</code></li>
          </ul>
        </section>
      )}
    </div>
  );
}
