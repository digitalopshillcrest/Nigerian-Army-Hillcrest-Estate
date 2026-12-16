import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ESTATE_NAME, ESTATE_SUBTITLE } from '../data/estateData';

const NAV_ITEMS = [
  { to: '/', label: 'Overview', mobileLabel: 'Overview', end: true },
  { to: '/residences', label: 'Residences', mobileLabel: 'Residences' },
  { to: '/community', label: 'Community', mobileLabel: 'Community plan' },
  { to: '/vision', label: 'Vision', mobileLabel: 'Vision' },
  { to: '/partners', label: 'Our partners', mobileLabel: 'Our partners' },
  { to: '/estate-profile', label: 'Estate profile', mobileLabel: 'Estate profile' }
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef(null);
  const { pathname } = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    function onKeyDown(e) {
      if (e.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    }
    function onResize() {
      if (window.matchMedia('(min-width: 961px)').matches) {
        setMenuOpen(false);
      }
    }
    document.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [menuOpen]);

  return (
    <header className="site-header">
      <div className="wrap nav">
        <Link className="brand" to="/" aria-label={`${ESTATE_NAME} home`}>
          <img
            className="brand-crest"
            src="/assets/images/nigerian-army-logo.webp"
            width="40"
            height="40"
            alt="Nigerian Army emblem"
          />
          <span className="brand-copy">
            <strong>{ESTATE_NAME}</strong>
            <small>{ESTATE_SUBTITLE}</small>
          </span>
        </Link>

        <ul className="nav-links" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                end={item.end}
                className={({ isActive }) => (isActive ? 'active' : undefined)}
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <Link className="nav-cta" to="/contact">
          Make an enquiry <span aria-hidden="true">↗</span>
        </Link>

        <button
          ref={toggleRef}
          className="nav-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            {menuOpen ? (
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.5" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.5" />
            )}
          </svg>
        </button>
      </div>

      {menuOpen && (
        <nav className="mobile-menu" id="mobile-menu" aria-label="Mobile navigation">
          <div className="wrap">
            <ul>
              {NAV_ITEMS.map((item) => (
                <li key={item.to}>
                  <Link to={item.to}>{item.mobileLabel}</Link>
                </li>
              ))}
              <li>
                <Link to="/contact">Enquiry</Link>
              </li>
            </ul>
            <Link className="button" to="/contact">
              Make an enquiry <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
