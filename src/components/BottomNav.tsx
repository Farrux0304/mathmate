import type { FeatureDef } from '../features/registry';

interface BottomNavProps {
  items: FeatureDef[];
  activeId: string;
  onSelect: (id: string) => void;
}

export function BottomNav({ items, activeId, onSelect }: BottomNavProps) {
  return (
    <nav className="bottom-nav" aria-label="Asosiy bo‘limlar">
      {items.map(({ id, label, Icon }) => {
        const active = id === activeId;
        return (
          <button
            key={id}
            type="button"
            className={`bottom-nav__item${active ? ' is-active' : ''}`}
            aria-current={active ? 'page' : undefined}
            onClick={() => onSelect(id)}
          >
            <Icon className="bottom-nav__icon" />
            <span className="bottom-nav__label">{label}</span>
          </button>
        );
      })}
    </nav>
  );
}
