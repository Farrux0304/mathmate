import { findTopic, getSubject } from '../../content';
import { Formulas } from '../formulas/Formulas';
import type { Screen } from './nav';
import { SubjectPage } from './SubjectPage';
import { SubjectsHome } from './SubjectsHome';
import { TopicPage } from './TopicPage';

interface SubjectsProps {
  screen: Screen;
  open: (screen: Screen) => void;
}

/** Fanlar bo'limi: joriy ekranni chizadi */
export function Subjects({ screen, open }: SubjectsProps) {
  if (screen.name === 'subject') {
    const subject = getSubject(screen.subjectId);
    if (subject) {
      return (
        <SubjectPage
          subject={subject}
          onOpenTopic={(topicId) => open({ name: 'topic', subjectId: subject.id, topicId })}
        />
      );
    }
  }

  if (screen.name === 'topic') {
    const found = findTopic(screen.subjectId, screen.topicId);
    if (found) return <TopicPage {...found} />;
  }

  if (screen.name === 'formulas') return <Formulas />;

  return (
    <SubjectsHome
      onOpenSubject={(subjectId) => open({ name: 'subject', subjectId })}
      onOpenFormulas={() => open({ name: 'formulas' })}
    />
  );
}

/** Sarlavhada ko'rsatiladigan nom */
export function screenTitle(screen: Screen): string {
  if (screen.name === 'subject') return getSubject(screen.subjectId)?.title ?? 'Fanlar';
  if (screen.name === 'topic') return getSubject(screen.subjectId)?.title ?? 'Fanlar';
  if (screen.name === 'formulas') return 'Barcha formulalar';
  return 'Fanlar';
}

/** Sarlavha belgisi uchun fan rangi */
export function screenSubject(screen: Screen): string | undefined {
  return screen.name === 'subject' || screen.name === 'topic' ? screen.subjectId : undefined;
}

export function screenKey(screen: Screen): string {
  if (screen.name === 'subject') return `s:${screen.subjectId}`;
  if (screen.name === 'topic') return `t:${screen.subjectId}:${screen.topicId}`;
  return screen.name;
}
