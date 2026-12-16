import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ESTATE_NAME } from '../data/estateData';

const NAV_ITEMS = [
  { to: '/', label: 'Overview', end: true },
  { to: '/residences', label: 'Residences' },
  { to: '/community', label: 'Community' },
  { to: '/vision', label: 'Vision' },
  { to: '/partners', label: 'Our partners' },
  { to: '/estate-profile', label: 'Estate profile' },
  { to: '/contact', label: 'Contact' }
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
      <div className="wrap header-top">
        <Link className="brand-group" to="/" aria-label={`${ESTATE_NAME} home`}>
          <span className="brand-logos">
            <img
              src="/assets/images/nigerian-army-logo.webp"
              width="36"
              height="36"
              alt="Nigerian Army"
            />
            <img
              className="logo-senl"
              src="/assets/images/senl-logo.webp"
              width="48"
              height="40"
              alt="Sappers Engineering Nigerian Limited"
            />
            <img
              className="logo-citybirds"
              src="/assets/images/city-birds-logo.webp"
              width="65"
              height="32"
              alt="City Birds Group"
            />
          </span>
          <span className="brand-divider" aria-hidden="true" />
          <strong className="brand-title">{ESTATE_NAME}</strong>
        </Link>

        <div className="header-actions">
          <a className="header-phone" href="tel:+2349092777711">+234 909 2777 711</a>
          <Link className="nav-cta" to="/contact">
            Make an enquiry <span aria-hidden="true">↗</span>
          </Link>
        </div>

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
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.6" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.6" />
            )}
          </svg>
        </button>
      </div>

      <div className="header-nav-bar">
        <div className="wrap">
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
        </div>
      </div>

      {menuOpen && (
        <nav className="mobile-menu" id="mobile-menu" aria-label="Mobile navigation">
          <div className="wrap">
            <ul>
              {NAV_ITEMS.map((item) => (
                <li key={item.to}>
                  <Link to={item.to}>{item.label}</Link>
                </li>
              ))}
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
