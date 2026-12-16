import { Link } from 'react-router-dom';
import { ESTATE_NAME, PARTNERS } from '../data/estateData';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <Link className="brand-group" to="/" aria-label={`${ESTATE_NAME} home`}>
              <strong className="brand-title">{ESTATE_NAME}</strong>
            </Link>
            <p className="footer-summary">
              A 100-hectare master-planned residential community in the Asokoro II highlands of Abuja.
            </p>
            <div className="footer-partners" aria-label="Project partner marks">
              {PARTNERS.map((p) => (
                <img
                  key={p.id}
                  src={p.logo}
                  width={Math.round((34 * p.width) / p.height)}
                  height="34"
                  alt={p.name}
                />
              ))}
            </div>
          </div>

          <div>
            <h2>Explore</h2>
            <ul>
              <li><Link to="/vision">Vision &amp; setting</Link></li>
              <li><Link to="/residences">Residence styles &amp; floor plans</Link></li>
              <li><Link to="/community">Community &amp; masterplan</Link></li>
              <li><Link to="/partners">Our partners</Link></li>
            </ul>
          </div>

          <div>
            <h2>Information &amp; Contact</h2>
            <ul>
              <li><Link to="/estate-profile">Estate profile &amp; FAQ</Link></li>
              <li><Link to="/privacy">Privacy policy</Link></li>
              <li><Link to="/contact">Make an enquiry</Link></li>
              <li><a href="tel:+2349092777711">+234 909 2777 711</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>{ESTATE_NAME} · Asokoro II, Abuja</span>
          <span>© {year} {ESTATE_NAME}</span>
        </div>
      </div>
    </footer>
  );
}
