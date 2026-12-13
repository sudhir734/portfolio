import { useEffect, useState } from 'react';

export interface TocItem {
  id: string;
  label: string;
  children?: { id: string; label: string }[];
}

interface TocSidebarProps {
  items: TocItem[];
}

export default function TocSidebar({ items }: TocSidebarProps) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? '');

  useEffect(() => {
    const flatIds = items.flatMap((i) => [
      i.id,
      ...(i.children?.map((c) => c.id) ?? []),
    ]);

    const onScroll = () => {
      let current = flatIds[0] ?? '';
      for (const id of flatIds) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.getBoundingClientRect().top;
          if (top <= 115) {
            current = id;
          }
        }
      }
      setActiveId(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [items]);

  const jumpTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveId(id);
    }
  };

  return (
    <aside className="sidebar margin-sidebar" aria-label="Table of contents">
      <nav id="TOC" role="doc-toc">
        <h2 id="toc-title">On this page</h2>
        <ul>
          {items.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  jumpTo(item.id);
                }}
                className={`toc-link ${activeId === item.id ? 'active' : ''}`}
              >
                {item.label}
              </a>
              {item.children && item.children.length > 0 && (
                <ul>
                  {item.children.map((sub) => (
                    <li key={sub.id}>
                      <a
                        href={`#${sub.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          jumpTo(sub.id);
                        }}
                        className={`toc-link ${activeId === sub.id ? 'active' : ''}`}
                      >
                        {sub.label}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
