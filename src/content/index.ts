import { algebra } from './algebra';
import { geometry } from './geometry';
import { physics } from './physics';
import type { Chapter, Subject, SubjectId, Topic } from './types';

export * from './types';

/** Fanlar tartibi — Fanlar sahifasida shu tartibda ko'rsatiladi */
export const SUBJECTS: Subject[] = [algebra, geometry, physics];

export function getSubject(id: string): Subject | undefined {
  return SUBJECTS.find((s) => s.id === id);
}

export function countTopics(subject: Subject): number {
  return subject.chapters.reduce((n, ch) => n + ch.topics.length, 0);
}

export function findTopic(subjectId: SubjectId, topicId: string): { subject: Subject; chapter: Chapter; topic: Topic } | undefined {
  const subject = getSubject(subjectId);
  if (!subject) return undefined;
  for (const chapter of subject.chapters) {
    const topic = chapter.topics.find((t) => t.id === topicId);
    if (topic) return { subject, chapter, topic };
  }
  return undefined;
}
