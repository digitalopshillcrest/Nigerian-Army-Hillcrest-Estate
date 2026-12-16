import { Link } from 'react-router-dom';
import PageMeta from '../components/PageMeta';
import { ESTATE_NAME, PARTNERS } from '../data/estateData';

export default function PartnersPage() {
  return (
    <div className="route-view">
      <PageMeta
        title={`Our Partners | ${ESTATE_NAME}`}
        description="Meet the project partners behind Nigerian Army Hillcrest Estate: Nigerian Army, Sappers Engineering Nigerian Limited (SENL), and City Birds Group."
      />

      <section className="page-intro">
        <div className="wrap">
          <p className="section-kicker">{ESTATE_NAME} · Partnership</p>
          <h1>Built through partnership.</h1>
          <p>
            {ESTATE_NAME} unites institutional stewardship, civil engineering excellence, and private real estate delivery across Asokoro II, Abuja.
          </p>
        </div>
      </section>

      <section>
        <div className="wrap">
          <p className="section-kicker">Project organizations</p>
          <h2>Working together at {ESTATE_NAME}.</h2>
          <p className="lede">
            Three organizations collaborate to plan, engineer, and deliver the 100-hectare Asokoro II residential community.
          </p>

          <div className="partner-grid">
            {PARTNERS.map((p) => (
              <article className="partner" key={p.id}>
                <span>{p.num}</span>
                <h3>{p.name}</h3>
                <p>{p.summary}</p>
              </article>
            ))}
          </div>

          <div className="source-marks">
            <p className="section-kicker">Official emblems</p>
            <h2>Project partners.</h2>
            <p className="lede">The consortium delivering {ESTATE_NAME}.</p>
            <div className="logo-grid">
              {PARTNERS.map((p) => (
                <figure className="logo-card" key={p.id}>
                  <img
                    src={p.logo}
                    width={p.width}
                    height={p.height}
                    alt={p.name}
                    loading="lazy"
                    decoding="async"
                  />
                  <figcaption>
                    {p.name}
                    <span>{p.role}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-paper">
        <div className="wrap two-col">
          <div>
            <p className="section-kicker">Project governance</p>
            <h2>A team with a shared standard.</h2>
            <p className="lede">
              Engineering discipline, master planning, and residential design expertise work side by side to shape an enduring neighbourhood in Asokoro II.
            </p>
            <p>
              For plot allocations, residence specifications, or corporate enquiries, contact the {ESTATE_NAME} team directly.
            </p>
          </div>
          <div className="quote-panel" style={{ background: 'var(--forest)' }}>
            <blockquote>Thoughtful planning. Distinctive living.</blockquote>
            <p>{ESTATE_NAME} · Asokoro II</p>
          </div>
        </div>
      </section>

      <section className="cta-band section-small">
        <div className="wrap split">
          <div>
            <p className="section-kicker">Get in touch</p>
            <h2>Let’s discuss {ESTATE_NAME}.</h2>
            <p>Our team in Abuja and Lagos can assist with availability, house specifications, and site visits.</p>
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
