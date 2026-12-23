import { MathView } from '../../components/MathView';
import type { Formula } from './data';

/** Bitta formula kartasi: nomi, formula, izoh va belgilar ma'nosi */
export function FormulaCard({ formula: f, highlighted = false }: { formula: Formula; highlighted?: boolean }) {
  return (
    <article id={`formula-${f.id}`} className={`card formula${highlighted ? ' is-highlighted' : ''}`}>
      <h3 className="formula__name">{f.name}</h3>
      <div className="formula__tex">
        <MathView tex={f.tex} block />
      </div>
      <p className="formula__desc">{f.description}</p>
      {f.legend && (
        <dl className="formula__legend">
          {f.legend.map(([sym, text]) => (
            <div key={sym} className="formula__legend-row">
              <dt>
                <MathView tex={sym} />
              </dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
      )}
    </article>
  );
}
