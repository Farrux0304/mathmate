import { useEffect, useState } from 'react';
import { FeedbackButton, hasFeedback } from '../../components/FeedbackButton';
import { ExternalLinkIcon, InfoIcon, LeafIcon } from '../../components/icons';
import { MathView } from '../../components/MathView';
import { getCategory, KIND_LABELS, type Topic } from '../../content';
import { openExternal } from '../../utils/openExternal';
import { FORMULAS } from '../formulas/data';
import { FormulaCard } from '../formulas/FormulaCard';
import { KIND_ICONS, TOOLS } from './meta';

interface TopicPageProps {
  topic: Topic;
  /** Qidiruvdan formula tanlangan bo'lsa — sahifa shu kartada ochiladi */
  formulaId?: string;
}

/** Mavzu sahifasi: Formulalar, Jadval, Eslatmalar, Misollar, Sinab ko'r bloklari */
export function TopicPage({ topic, formulaId }: TopicPageProps) {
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
  // Tekshirilmaganlik ogohlantirishi faqat o'quv mazmuni bor mavzularda chiqadi
  const hasContent = theory.length > 0 || formulas.length > 0 || examples.length > 0;
  const showUnverified = hasContent && !topic.verified;

  const KindIcon = KIND_ICONS[topic.kind];
  const category = getCategory(topic.category);

  useEffect(() => {
    if (!formulaId) return;
    let cancelled = false;
    const reveal = () => {
      if (!cancelled) document.getElementById(`formula-${formulaId}`)?.scrollIntoView({ block: 'start' });
    };
    reveal();
    // KaTeX shriftlari yuklangach yuqoridagi kartalar balandligi o'zgaradi — joyini yana bir marta to'g'rilaymiz
    if (document.fonts.status === 'loading') void document.fonts.ready.then(reveal);
    return () => {
      cancelled = true;
    };
  }, [formulaId]);

  return (
    <div className={`topic subj--${category.subject}`}>
      <header className="topic__hero">
        <span className="topic__crumb">{category.title}</span>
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
          <span>Bu mavzu hali to‘liq tekshirilmagan</span>
        </div>
      )}

      {formulas.length > 0 && (
        <section className="block">
          <h2 className="block__title">Formulalar</h2>
          {formulas.map((f) => (
            <FormulaCard key={f.id} formula={f} highlighted={f.id === formulaId} />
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
                <a
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sources__link"
                  onClick={(e) => {
                    e.preventDefault();
                    openExternal(src.url);
                  }}
                >
                  <span>{src.title}</span>
                  <ExternalLinkIcon className="sources__icon" />
                </a>
                {src.note && <p className="sources__note">{src.note}</p>}
              </li>
            ))}
          </ul>
        </section>
      )}

      {hasFeedback && (
        <div className="feedback">
          <p className="feedback__text">Xato topdingizmi yoki taklifingiz bormi?</p>
          <FeedbackButton />
        </div>
      )}
    </div>
  );
}
