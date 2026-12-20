import type { GeoSolution } from '../features/geometry/types';
import { MathView } from './MathView';

interface SolutionViewProps {
  solution: GeoSolution;
}

/** Qadamma-qadam yechim va javoblar bloki (Solver uslubidagi qadamlar, bir nechta javob bilan). */
export function SolutionView({ solution }: SolutionViewProps) {
  return (
    <section className="card solution" aria-live="polite">
      <div className="solution__head">
        <span className="chip chip--accent">{solution.title}</span>
      </div>
      <div className="solution__problem solution__problem--given">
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
  );
}
