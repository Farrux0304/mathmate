import { useState } from 'react';
import { ExternalLinkIcon, InfoIcon, LeafIcon } from '../../components/icons';
import { MathView } from '../../components/MathView';
import { KIND_LABELS, type Chapter, type Subject, type Topic } from '../../content';
import { FORMULAS } from '../formulas/data';
import { FormulaCard } from '../formulas/FormulaCard';
import { KIND_ICONS, splitChapterTitle, TOOLS } from './meta';

interface TopicPageProps {
  subject: Subject;
  chapter: Chapter;
  topic: Topic;
}

/** Mavzu sahifasi: Nazariya, Formulalar, Hisoblagich, Misollar bloklari */
export function TopicPage({ subject, chapter, topic }: TopicPageProps) {
  const tools = topic.tools ?? [];
  const [toolId, setToolId] = useState(tools[0]);
  const activeTool = tools.includes(toolId) ? toolId : tools[0];

  const theory = topic.theory ?? [];
  const formulas = (topic.formulas ?? []).flatMap((id) => FORMULAS.filter((f) => f.id === id));
  const examples = topic.examples ?? [];

  const missing = [
    theory.length === 0 && 'nazariya',
    formulas.length === 0 && 'formulalar',
    examples.length === 0 && 'misollar',
  ].filter(Boolean) as string[];

  const sources = topic.sources ?? [];
  // Darslik bilan tekshirilmaganlik ogohlantirishi faqat o'quv mazmuni bor mavzularda chiqadi
  const hasContent = theory.length > 0 || formulas.length > 0 || examples.length > 0;
  const showUnverified = hasContent && !topic.verified;

  const KindIcon = KIND_ICONS[topic.kind];
  const { label, name } = splitChapterTitle(chapter.title);

  return (
    <div className={`topic subj--${subject.id}`}>
      <header className="topic__hero">
        <span className="topic__crumb">
          {subject.title} · {label ?? name}
        </span>
        <h1 className="topic__title">{topic.title}</h1>
        {topic.kind !== 'topic' && (
          <span className="kind-badge kind-badge--lg">
            <KindIcon />
            {KIND_LABELS[topic.kind]}
          </span>
        )}
      </header>

      {showUnverified && (
        <div className="notice" role="note">
          <InfoIcon className="notice__icon" />
          <span>Bu mavzu hali darslik bilan tekshirilmagan</span>
        </div>
      )}

      {theory.length > 0 && (
        <section className="block">
          <h2 className="block__title">Nazariya</h2>
          <div className="card block__card">
            {theory.map((p, i) => (
              <p key={i} className="block__para">
                {p}
              </p>
            ))}
            {topic.theoryTable && (
              <div className="table-wrap">
                <table className="theory-table">
                  {topic.theoryTable.caption && <caption>{topic.theoryTable.caption}</caption>}
                  <thead>
                    <tr>
                      {topic.theoryTable.head.map((h) => (
                        <th key={h} scope="col">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {topic.theoryTable.rows.map((row, i) => (
                      <tr key={i}>
                        {row.map((cell, j) =>
                          j === 0 ? (
                            <th key={j} scope="row">
                              {cell}
                            </th>
                          ) : (
                            <td key={j}>{cell}</td>
                          ),
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </section>
      )}

      {formulas.length > 0 && (
        <section className="block">
          <h2 className="block__title">Formulalar</h2>
          {formulas.map((f) => (
            <FormulaCard key={f.id} formula={f} />
          ))}
        </section>
      )}

      {activeTool && (
        <section className="block">
          <h2 className="block__title">Hisoblagich</h2>
          {tools.length > 1 && (
            <div className="seg seg--full block__seg" role="tablist" aria-label="Hisoblagichni tanlang">
              {tools.map((id) => (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={id === activeTool}
                  className={id === activeTool ? 'is-active' : ''}
                  onClick={() => setToolId(id)}
                >
                  {TOOLS[id].label}
                </button>
              ))}
            </div>
          )}
          <div className="block__tool" key={activeTool}>
            {TOOLS[activeTool].render({ physicsTopics: topic.physicsTopics })}
          </div>
        </section>
      )}

      {examples.length > 0 && (
        <section className="block">
          <h2 className="block__title">Misollar</h2>
          {examples.map((ex, i) => (
            <article key={i} className="card example">
              <div className="example__problem">{ex.tex ? <MathView tex={ex.problem} block /> : ex.problem}</div>
              <div className="example__answer">
                <span className="example__label">Javob:</span> {ex.tex ? <MathView tex={ex.answer} /> : ex.answer}
              </div>
            </article>
          ))}
        </section>
      )}

      {missing.length > 0 && (
        <div className="soon">
          <span className="soon__icon" aria-hidden>
            <LeafIcon />
          </span>
          <p className="soon__title">Bu mavzu tez orada qo‘shiladi</p>
          <p className="soon__text">
            {capitalize(joinUz(missing))} ustida ishlayapmiz.
            {activeTool && ' Hozircha yuqoridagi hisoblagichdan foydalanishingiz mumkin.'}
          </p>
        </div>
      )}

      {sources.length > 0 && (
        <section className="block sources">
          <h2 className="block__title">Manbalar</h2>
          <ul className="sources__list">
            {sources.map((src) => (
              <li key={src.url} className="sources__item">
                <a href={src.url} target="_blank" rel="noopener noreferrer" className="sources__link">
                  <span>{src.title}</span>
                  <ExternalLinkIcon className="sources__icon" />
                </a>
                {src.note && <p className="sources__note">{src.note}</p>}
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

function joinUz(items: string[]): string {
  if (items.length <= 1) return items.join('');
  return `${items.slice(0, -1).join(', ')} va ${items[items.length - 1]}`;
}

function capitalize(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}
