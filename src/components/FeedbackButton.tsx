import { FEEDBACK_URL } from '../config';
import { openExternal } from '../utils/openExternal';
import { ExternalLinkIcon } from './icons';

/** Fikr bildirish havolasi sozlanganmi (src/config.ts) */
export const hasFeedback = FEEDBACK_URL !== '';

/** Fikr bildirish formasini ochadi. Havolaga hech qanday ma'lumot (mavzu, so'rov) qo'shilmaydi. */
export function FeedbackButton({ label = 'Fikr bildirish' }: { label?: string }) {
  if (!hasFeedback) return null;
  return (
    <button type="button" className="feedback-btn" onClick={() => openExternal(FEEDBACK_URL)}>
      {label}
      <ExternalLinkIcon width={16} height={16} />
    </button>
  );
}
