import { algebraTopics } from './algebra';
import { CATEGORIES } from './categories';
import { geometry } from './geometry';
import { physics } from './physics';
import type { Category, CategoryId, Subject, SubjectId, Topic } from './types';

export * from './types';

/**
 * Ilovada ko'rinadigan fanlar — yagona boshqaruv joyi.
 * 'geometry' yoki 'physics' qo'shilsa, mavzulari ham, formulalari ham ro'yxat va qidiruvga kiradi.
 */
export const ENABLED_SUBJECTS: SubjectId[] = ['algebra'];

/** Eski tuzilmadagi fanni (boblar bilan) yassi ro'yxatga aylantiradi */
function flatten(subject: Subject, category: CategoryId): Topic[] {
  return subject.chapters.flatMap((ch) =>
    ch.topics.map((t) => ({ ...t, id: `${subject.id}-${t.id}`, category, keywords: [], addedAt: '' })),
  );
}

const TOPICS_BY_SUBJECT: Record<SubjectId, Topic[]> = {
  algebra: algebraTopics,
  geometry: flatten(geometry, 'geometriya'),
  physics: flatten(physics, 'fizika'),
};

/** Ilovadagi barcha (yoqilgan) mavzular */
export const TOPICS: Topic[] = ENABLED_SUBJECTS.flatMap((id) => TOPICS_BY_SUBJECT[id]);

export function getCategory(id: CategoryId): Category {
  return CATEGORIES.find((c) => c.id === id)!;
}

export function topicsIn(id: CategoryId): Topic[] {
  return TOPICS.filter((t) => t.category === id);
}

export function findTopic(id: string): Topic | undefined {
  return TOPICS.find((t) => t.id === id);
}

/** Kamida bitta mavzusi bor bo'limlar */
export const VISIBLE_CATEGORIES: Category[] = CATEGORIES.filter((c) => topicsIn(c.id).length > 0);

/** Oxirgi qo'shilgan mavzular (yangisi birinchi) */
export function recentTopics(limit = 5): Topic[] {
  return TOPICS.filter((t) => t.addedAt)
    .sort((a, b) => b.addedAt.localeCompare(a.addedAt))
    .slice(0, limit);
}
