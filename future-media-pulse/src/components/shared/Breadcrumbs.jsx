import { Link } from 'react-router-dom';

export default function Breadcrumbs({ items = [], className = '' }) {
  if (!items.length) return null;

  return (
    <nav aria-label="breadcrumb" className={`text-sm text-white/70 ${className}`}>
      <ol className="flex flex-wrap items-center gap-1">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={`${item.href || item.label}-${index}`} className="flex items-center gap-1">
              {index > 0 ? <span className="opacity-60">/</span> : null}
              {isLast || !item.href ? (
                <span className={isLast ? 'text-white' : undefined}>{item.label}</span>
              ) : (
                <Link to={item.href} className="hover:text-white transition-colors">
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
