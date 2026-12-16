import { Link } from 'react-router-dom';
import { ESTATE_NAME, OFFICES, PARTNERS } from '../data/estateData';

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
                  width={Math.round((32 * p.width) / p.height)}
                  height="32"
                  alt={p.name}
                />
              ))}
            </div>
          </div>

          {OFFICES.map((office) => (
            <div className="footer-office" key={office.city}>
              <h2>{office.city}</h2>
              <address>
                {office.entity}<br />
                {office.address}
              </address>
              <p>
                {office.phones.map((num, idx) => (
                  <span key={num}>
                    {idx > 0 && ' · '}
                    <a href={`tel:${num.replace(/\s+/g, '')}`}>{num}</a>
                  </span>
                ))}
              </p>
            </div>
          ))}

          <div>
            <h2>Quick Links</h2>
            <ul>
              <li><Link to="/residences">Residences</Link></li>
              <li><Link to="/contact">Make an enquiry</Link></li>
              <li><Link to="/privacy">Privacy policy</Link></li>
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
