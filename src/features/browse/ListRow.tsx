import type { ReactNode } from 'react';
import { ChevronRightIcon } from '../../components/icons';

interface ListRowProps {
  icon: ReactNode;
  title: string;
  meta?: ReactNode;
  onClick: () => void;
}

/** Ro'yxat qatori: belgi, nom va izoh. Qidiruv natijalari va mavzular ro'yxatida ishlatiladi. */
export function ListRow({ icon, title, meta, onClick }: ListRowProps) {
  return (
    <li>
      <button type="button" className="topic-row" onClick={onClick}>
        <span className="topic-row__icon" aria-hidden>
          {icon}
        </span>
        <span className="topic-row__body">
          <span className="topic-row__title">{title}</span>
          {meta && <span className="topic-row__meta">{meta}</span>}
        </span>
        <ChevronRightIcon className="topic-row__chevron" />
      </button>
    </li>
  );
}
