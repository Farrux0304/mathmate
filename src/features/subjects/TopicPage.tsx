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

/** Mavzu sahifasi: Formulalar, Jadval, Eslatmalar, Misollar, Sinab ko'r bloklari */
export function TopicPage({ subject, chapter, topic }: TopicPageProps) {
  const tools = topic.tools ?? [];
  const [toolId, setToolId] = useState(tools[0]);
  const activeTool = tools.includes(toolId) ? toolId : tools[0];

  const theory = topic.theory ?? [];
  const formulas = (topic.formulas ?? []).flatMap((id) => FORMULAS.filter((f) => f.id === id));
  const examples = topic.examples ?? [];

  const table = topic.theoryTable;
  const tableTitle = table?.caption ?? 'Jadval';

  // "Tez orada" bloki faqat formulalar ham, misollar ham yo'q bo'lganda chiqadi
  const isEmpty = formulas.length === 0 && examples.length === 0;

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

      {formulas.length > 0 && (
        <section className="block">
          <h2 className="block__title">Formulalar</h2>
          {formulas.map((f) => (
            <FormulaCard key={f.id} formula={f} />
          ))}
        </section>
      )}

      {table && (
        <section className="block">
          <h2 className="block__title">{tableTitle}</h2>
          <div className="card block__card">
            <div className="table-wrap">
              <table className="theory-table" aria-label={tableTitle}>
                <thead>
                  <tr>
                    {table.head.map((h) => (
                      <th key={h} scope="col">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {table.rows.map((row, i) => (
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
          </div>
        </section>
      )}

      {theory.length > 0 && (
        <section className="block">
          <h2 className="block__title">Eslatmalar</h2>
          <div className="card block__card">
            {theory.map((p, i) => (
              <p key={i} className="block__para">
                {p}
              </p>
            ))}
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

      {isEmpty && (
        <div className="soon">
          <span className="soon__icon" aria-hidden>
            <LeafIcon />
          </span>
          <p className="soon__title">Bu mavzu tez orada qo‘shiladi</p>
          <p className="soon__text">
            Formulalar va misollar ustida ishlayapmiz.
            {activeTool && ' Hozircha pastdagi hisoblagichdan foydalanishingiz mumkin.'}
          </p>
        </div>
      )}

      {activeTool && (
        <section className="block">
          <h2 className="block__title">Sinab ko‘r</h2>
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
