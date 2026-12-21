import { version } from '../../../package.json';
import { BookIcon, ChevronRightIcon } from '../../components/icons';
import { countTopics, SUBJECTS, type SubjectId } from '../../content';
import { SUBJECT_ICONS } from './meta';

interface SubjectsHomeProps {
  onOpenSubject: (id: SubjectId) => void;
  onOpenFormulas: () => void;
}

/** Fanlar sahifasi: har bir fan uchun katta karta */
export function SubjectsHome({ onOpenSubject, onOpenFormulas }: SubjectsHomeProps) {
  return (
    <div className="subjects">
      <p className="subjects__lead">Bugun nimani o‘rganamiz?</p>

      {SUBJECTS.map((s) => {
        const Icon = SUBJECT_ICONS[s.id];
        return (
          <button key={s.id} type="button" className={`subject-card subj--${s.id}`} onClick={() => onOpenSubject(s.id)}>
            <span className="subject-card__icon">
              <Icon />
            </span>
            <span className="subject-card__body">
              <span className="subject-card__title">{s.title}</span>
              <span className="subject-card__desc">{s.description}</span>
              <span className="subject-card__count">
                {s.chapters.length} bob · {countTopics(s)} ta mavzu
              </span>
            </span>
            <ChevronRightIcon className="subject-card__chevron" />
          </button>
        );
      })}

      <button type="button" className="soft-link" onClick={onOpenFormulas}>
        <BookIcon className="soft-link__icon" />
        <span>Barcha formulalar</span>
        <ChevronRightIcon className="soft-link__chevron" />
      </button>

      <p className="app-version">Versiya {version}</p>
    </div>
  );
}
