import { useRouter } from '../context/RouterContext';
import { BreadcrumbSchemaItem } from './SeoHead';

interface BreadcrumbsProps {
  items: BreadcrumbSchemaItem[];
  dark?: boolean;
}

export function Breadcrumbs({ items, dark = false }: BreadcrumbsProps) {
  const { navigate } = useRouter();

  return (
    <nav aria-label="Breadcrumb" className="text-xs sm:text-sm">
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.path} className="flex items-center gap-2">
              {idx > 0 && (
                <span
                  aria-hidden="true"
                  className={dark ? 'text-white/40' : 'text-slate-400'}
                >
                  /
                </span>
              )}
              {isLast ? (
                <span
                  aria-current="page"
                  className={
                    dark
                      ? 'text-[#DFBA69] font-medium'
                      : 'text-[#0B172A] font-medium'
                  }
                >
                  {item.name}
                </span>
              ) : (
                <a
                  href={item.path}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(item.path);
                  }}
                  className={`transition-colors hover:underline underline-offset-4 ${
                    dark
                      ? 'text-white/75 hover:text-white'
                      : 'text-slate-600 hover:text-[#0A0D12]'
                  }`}
                >
                  {item.name}
                </a>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
