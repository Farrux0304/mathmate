import { getCategory, topicsIn, type CategoryId } from '../../content';
import { ListRow } from './ListRow';
import { KIND_ICONS, TOOLS } from './meta';

interface CategoryPageProps {
  categoryId: CategoryId;
  onOpenTopic: (topicId: string) => void;
}

/** Bo'lim sahifasi: shu bo'limdagi mavzular */
export function CategoryPage({ categoryId, onOpenTopic }: CategoryPageProps) {
  const category = getCategory(categoryId);
  const topics = topicsIn(categoryId);

  return (
    <div className={`topic subj--${category.subject}`}>
      <header className="topic__hero">
        <span className="topic__crumb">{topics.length} ta mavzu</span>
        <h1 className="topic__title">{category.title}</h1>
      </header>

      <ul className="topic-list">
        {topics.map((t) => {
          const KindIcon = KIND_ICONS[t.kind];
          return (
            <ListRow
              key={t.id}
              icon={t.kind === 'topic' ? <span className="glyph">{category.glyph}</span> : <KindIcon />}
              title={t.title}
              meta={t.tools?.map((tool) => TOOLS[tool].label).join(' · ')}
              onClick={() => onOpenTopic(t.id)}
            />
          );
        })}
      </ul>
    </div>
  );
}
