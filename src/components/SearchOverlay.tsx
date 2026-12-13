import { useState, useEffect, useRef } from 'react';
import { SEARCH_INDEX, type PageRoute } from '../data/profileData';

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectResult: (page: PageRoute, anchor?: string) => void;
}

export default function SearchOverlay({
  isOpen,
  onClose,
  onSelectResult,
}: SearchOverlayProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const q = query.trim().toLowerCase();
  const matches = q
    ? SEARCH_INDEX.filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.section.toLowerCase().includes(q) ||
          item.keywords.toLowerCase().includes(q)
      )
    : SEARCH_INDEX;

  return (
    <div
      className="quarto-search-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Search site"
      onClick={onClose}
    >
      <div className="quarto-search-dialog" onClick={(e) => e.stopPropagation()}>
        <div className="quarto-search-input-row">
          <i className="bi bi-search" style={{ color: '#6c757d' }} aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search portfolio, CV, disclosures, conferences..."
            aria-label="Search"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              style={{
                border: 0,
                background: 'transparent',
                color: '#6c757d',
                cursor: 'pointer',
                fontSize: '0.85rem',
              }}
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            style={{
              border: '1px solid #dee2e6',
              background: '#f8f9fa',
              color: '#495057',
              borderRadius: '4px',
              padding: '0.15rem 0.45rem',
              fontSize: '0.78rem',
              cursor: 'pointer',
            }}
          >
            Esc
          </button>
        </div>

        <ul className="quarto-search-results-list">
          {matches.length === 0 ? (
            <li style={{ padding: '1rem', color: '#6c757d', fontSize: '0.92rem' }}>
              No results
            </li>
          ) : (
            matches.map((item, idx) => (
              <li key={idx}>
                <button
                  type="button"
                  className="quarto-search-result-item"
                  onClick={() => {
                    onSelectResult(item.page, item.anchor);
                    onClose();
                  }}
                >
                  <div className="quarto-search-result-title">{item.title}</div>
                  <div className="quarto-search-result-meta">{item.section}</div>
                </button>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
}
