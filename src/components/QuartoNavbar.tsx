import { useState, useEffect, useRef } from 'react';
import { PROFILE, type PageRoute } from '../data/profileData';

interface QuartoNavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  onOpenSearch: () => void;
}

export default function QuartoNavbar({
  currentPage,
  onNavigate,
  onOpenSearch,
}: QuartoNavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [pinned, setPinned] = useState(true);
  const lastScrollY = useRef(0);

  // Headroom-style scroll hide/show matching Quarto's headroom.min.js
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      if (y <= 60) {
        setPinned(true);
      } else if (y > lastScrollY.current + 6) {
        setPinned(false);
        setMenuOpen(false);
      } else if (y < lastScrollY.current - 6) {
        setPinned(true);
      }
      lastScrollY.current = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (page: PageRoute) => {
    setMenuOpen(false);
    onNavigate(page);
  };

  return (
    <header
      id="quarto-header"
      className={`headroom fixed-top ${pinned ? 'headroom--pinned' : 'headroom--unpinned'}`}
    >
      <nav className="navbar" aria-label="Primary navigation">
        <div className="navbar-container">
          <div
            className="navbar-mobile-bar"
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              width: '100%',
            }}
          >
            <button
              type="button"
              className="navbar-toggler"
              aria-expanded={menuOpen}
              aria-label="Toggle navigation"
              onClick={() => setMenuOpen((v) => !v)}
            >
              <i className={`bi ${menuOpen ? 'bi-x-lg' : 'bi-list'}`} aria-hidden="true" />
            </button>

            <div className={`navbar-collapse ${menuOpen ? 'show' : ''}`} id="navbarCollapse">
              <ul className="navbar-nav">
                <li className="nav-item">
                  <button
                    type="button"
                    onClick={() => handleNav('home')}
                    className={`nav-link-top ${currentPage === 'home' ? 'active' : ''}`}
                    aria-current={currentPage === 'home' ? 'page' : undefined}
                  >
                    Home
                  </button>
                </li>
                <li className="nav-item">
                  <button
                    type="button"
                    onClick={() => handleNav('cv')}
                    className={`nav-link-top ${currentPage === 'cv' ? 'active' : ''}`}
                    aria-current={currentPage === 'cv' ? 'page' : undefined}
                  >
                    Full CV
                  </button>
                </li>
                <li className="nav-item">
                  <button
                    type="button"
                    onClick={() => handleNav('conferences')}
                    className={`nav-link-top ${currentPage === 'conferences' ? 'active' : ''}`}
                    aria-current={currentPage === 'conferences' ? 'page' : undefined}
                  >
                    Conference DL
                  </button>
                </li>
              </ul>

              <ul className="navbar-nav ms-auto" style={{ flexDirection: 'row', width: 'auto' }}>
                <li className="nav-item">
                  <button
                    type="button"
                    onClick={onOpenSearch}
                    className="navbar-icon-btn"
                    title="Search (f or /)"
                    aria-label="Search"
                  >
                    <i className="bi bi-search" aria-hidden="true" />
                  </button>
                </li>
                <li className="nav-item">
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="navbar-icon-btn"
                    aria-label="GitHub"
                    title="GitHub"
                  >
                    <i className="bi bi-github" role="img" aria-label="GitHub" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
