import { Link } from 'react-router-dom';
import PageMeta from '../components/PageMeta';
import { ESTATE_NAME, FAQS, RESIDENCES } from '../data/estateData';

export default function ProfilePage() {
  return (
    <div className="route-view">
      <PageMeta
        title={`Estate Profile & FAQ | ${ESTATE_NAME}`}
        description="Explore the Nigerian Army Hillcrest Estate project profile, architectural specification matrix, pricing guide, and frequently asked questions."
      />

      <section className="page-intro">
        <div className="wrap">
          <p className="section-kicker">Development profile</p>
          <h1>Discover {ESTATE_NAME}.</h1>
          <p>
            Review residence specifications, floor plan capacities, masterplan allocations, and frequently asked questions for Asokoro II.
          </p>
          <div className="button-row">
            <a className="button button-light" href="/Hillcrest-Project-Profile.pdf" target="_blank" rel="noopener noreferrer">
              View project profile PDF <span aria-hidden="true">↗</span>
            </a>
            <a className="button button-outline-light" href="/Hillcrest-Project-Profile.pdf" download>
              Download profile PDF
            </a>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap two-col">
          <div>
            <p className="section-kicker">The development</p>
            <h2>A residential landmark in Asokoro II.</h2>
            <p className="lede">
              {ESTATE_NAME} brings together six signature house typologies, planned internal infrastructure, and green landscapes across 100 hectares in Abuja.
            </p>
            <p>
              Compare residence configurations below or inspect the full interactive floor plans and pricing schedules on the Residences page.
            </p>
            <Link className="link-arrow" to="/residences">
              Explore floor plans &amp; pricing
            </Link>
          </div>
          <div className="quote-panel" style={{ background: 'var(--forest)' }}>
            <blockquote>Security. Integrity. Comfort.</blockquote>
            <p>{ESTATE_NAME} · Asokoro II</p>
          </div>
        </div>

        <div className="wrap" style={{ marginTop: '3.5rem' }}>
          <p className="section-kicker">Architectural schedule</p>
          <h3>Summary of residence typologies.</h3>
          <div className="table-scroll">
            <table className="spec-table">
              <thead>
                <tr>
                  <th>Residence Name</th>
                  <th>Category</th>
                  <th>Bedrooms</th>
                  <th>Bathrooms</th>
                  <th>Lounges</th>
                  <th>Parking</th>
                  <th>Additional Highlights</th>
                </tr>
              </thead>
              <tbody>
                {RESIDENCES.map((r) => (
                  <tr key={r.id}>
                    <td>
                      <strong>
                        <Link to={`/residences#${r.id}`}>{r.name}</Link>
                      </strong>
                    </td>
                    <td>{r.category}</td>
                    <td>{r.bedrooms}</td>
                    <td>{r.bathrooms}</td>
                    <td>{r.lounges}</td>
                    <td>{r.parking}</td>
                    <td>{r.extras}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section-paper">
        <div className="wrap">
          <p className="section-kicker">Frequently asked questions</p>
          <h2>Good to know.</h2>
          <div className="faq">
            {FAQS.map((item) => (
              <details key={item.q}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band section-small">
        <div className="wrap split">
          <div>
            <p className="section-kicker">Make it yours</p>
            <h2>Speak with the {ESTATE_NAME} team.</h2>
            <p>Request current allocation terms, unit availability, and scheduled inspection times.</p>
          </div>
          <div className="button-row">
            <Link className="button button-light" to="/contact">
              Contact our team <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
