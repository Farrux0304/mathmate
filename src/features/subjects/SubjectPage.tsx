import { ChevronDownIcon, ChevronRightIcon } from '../../components/icons';
import { KIND_LABELS, type Subject } from '../../content';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { KIND_ICONS, splitChapterTitle, TOOLS } from './meta';

interface SubjectPageProps {
  subject: Subject;
  onOpenTopic: (topicId: string) => void;
}

/** Fan sahifasi: ochiladigan boblar va ularning ichidagi mavzular */
export function SubjectPage({ subject, onOpenTopic }: SubjectPageProps) {
  const [openIds, setOpenIds] = useLocalStorage<string[]>(`mathmate.open.${subject.id}`, [subject.chapters[0]?.id ?? '']);

  const toggle = (id: string) =>
    setOpenIds((ids) => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]));

  return (
    <div className={`subject subj--${subject.id}`}>
      <p className="subject__desc">{subject.description}</p>

      {subject.chapters.map((ch) => {
        const open = openIds.includes(ch.id);
        const { label, name } = splitChapterTitle(ch.title);
        const panelId = `chapter-${subject.id}-${ch.id}`;
        return (
          <section key={ch.id} className={`chapter${open ? ' is-open' : ''}`}>
            <button
              type="button"
              className="chapter__head"
              aria-expanded={open}
              aria-controls={panelId}
              onClick={() => toggle(ch.id)}
            >
              <span className="chapter__text">
                {label && <span className="chapter__label">{label}</span>}
                <span className="chapter__name">{name}</span>
                <span className="chapter__count">{ch.topics.length} ta mavzu</span>
              </span>
              <ChevronDownIcon className="chapter__chevron" />
            </button>

            <div className="chapter__panel" id={panelId}>
              <div className="chapter__inner">
                <ul className="topic-list">
                  {ch.topics.map((t) => {
                    const KindIcon = KIND_ICONS[t.kind];
                    return (
                      <li key={t.id}>
                        <button
                          type="button"
                          className={`topic-row topic-row--${t.kind}`}
                          tabIndex={open ? 0 : -1}
                          onClick={() => onOpenTopic(t.id)}
                        >
                          <span className="topic-row__icon" aria-hidden>
                            <KindIcon />
                          </span>
                          <span className="topic-row__body">
                            <span className="topic-row__title">{t.title}</span>
                            {(t.kind !== 'topic' || t.tools?.length) && (
                              <span className="topic-row__meta">
                                {t.kind !== 'topic' && <span className="kind-badge">{KIND_LABELS[t.kind]}</span>}
                                {t.tools?.map((tool) => {
                                  const ToolIcon = TOOLS[tool].Icon;
                                  return (
                                    <span key={tool} className="tool-badge" title={TOOLS[tool].label}>
                                      <ToolIcon />
                                      <span className="visually-hidden">{TOOLS[tool].label}</span>
                                    </span>
                                  );
                                })}
                              </span>
                            )}
                          </span>
                          <ChevronRightIcon className="topic-row__chevron" />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
