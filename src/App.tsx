import { useState, useEffect, useCallback } from 'react';
import QuartoNavbar from './components/QuartoNavbar';
import SearchOverlay from './components/SearchOverlay';
import HomePage from './pages/HomePage';
import FullCvPage from './pages/FullCvPage';
import ConferencesPage from './pages/ConferencesPage';
import { PROFILE, type PageRoute } from './data/profileData';

function getPageFromHash(): PageRoute {
  const h = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  if (h === 'cv' || h.startsWith('cv/')) return 'cv';
  if (h === 'conferences' || h.startsWith('conferences/')) return 'conferences';
  return 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(getPageFromHash);
  const [searchOpen, setSearchOpen] = useState(false);

  // Sync browser back/forward with hash
  useEffect(() => {
    const onHashChange = () => {
      setCurrentPage(getPageFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Update document.title dynamically matching gotchance.github.io
  useEffect(() => {
    if (currentPage === 'cv') {
      document.title = `Curriculum Vitae – ${PROFILE.name}`;
    } else if (currentPage === 'conferences') {
      document.title = `Conference Deadlines – ${PROFILE.name}`;
    } else {
      document.title = PROFILE.name;
    }
  }, [currentPage]);

  // Quarto keyboard shortcuts ('f', '/', 's') to open search overlay
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInput =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable);
      if (isInput || e.ctrlKey || e.metaKey || e.altKey) return;

      if (e.key === '/' || e.key.toLowerCase() === 'f' || e.key.toLowerCase() === 's') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const navigate = useCallback((page: PageRoute, anchor?: string) => {
    setCurrentPage(page);
    window.location.hash = page === 'home' ? '' : `#/${page}`;

    if (anchor) {
      setTimeout(() => {
        const el = document.getElementById(anchor);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  return (
    <>
      <QuartoNavbar
        currentPage={currentPage}
        onNavigate={(page) => navigate(page)}
        onOpenSearch={() => setSearchOpen(true)}
      />

      {searchOpen && (
        <SearchOverlay
          isOpen={searchOpen}
          onClose={() => setSearchOpen(false)}
          onSelectResult={navigate}
        />
      )}

      {currentPage === 'home' && <HomePage onNavigate={(p) => navigate(p)} />}
      {currentPage === 'cv' && <FullCvPage />}
      {currentPage === 'conferences' && <ConferencesPage />}

      <footer className="footer">
        <p>Last updated: {PROFILE.lastUpdated}</p>
      </footer>
    </>
  );
}
