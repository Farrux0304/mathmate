/** Shakl kartalaridagi kichik belgi (ikonka) */
export function ShapeIcon({ id }: { id: string }) {
  const common = { className: 'geo-icon__shape' };
  let body;
  switch (id) {
    case 'square':
      body = <rect {...common} x="12" y="6" width="24" height="24" />;
      break;
    case 'rectangle':
      body = <rect {...common} x="5" y="9" width="38" height="20" />;
      break;
    case 'triangle':
      body = <polygon {...common} points="6,30 42,30 28,6" />;
      break;
    case 'circle':
      body = (
        <>
          <circle {...common} cx="24" cy="18" r="13" />
          <line className="geo-icon__line" x1="24" y1="18" x2="37" y2="18" />
        </>
      );
      break;
    case 'parallelogram':
      body = <polygon {...common} points="4,30 34,30 44,8 14,8" />;
      break;
    case 'trapezoid':
      body = <polygon {...common} points="4,30 44,30 34,8 14,8" />;
      break;
    case 'right-triangle':
      body = (
        <>
          <polygon {...common} points="8,30 40,30 8,6" />
          <path className="geo-icon__line" d="M 8 24 L 14 24 L 14 30" />
        </>
      );
      break;
    default:
      body = null;
  }
  return (
    <svg className="geo-icon" viewBox="0 0 48 36" aria-hidden>
      {body}
    </svg>
  );
}
