import { Link } from 'react-router-dom';
import PageMeta from '../components/PageMeta';
import { ESTATE_NAME, PARTNERS, RESIDENCES } from '../data/estateData';

const FEATURED_IDS = ['sappers-arena', 'queen-of-the-battle', 'vulcans-field'];

export default function HomePage() {
  const featured = RESIDENCES.filter((r) => FEATURED_IDS.includes(r.id));

  return (
    <div className="route-view">
      <PageMeta
        title={`${ESTATE_NAME} | Asokoro II, Abuja`}
        description="Discover Nigerian Army Hillcrest Estate in Asokoro II, Abuja: 100 hectares of master-planned living, six signature architectural residences, floor plans, and allocation schedules."
      />

      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <span className="hero-badge">{ESTATE_NAME} · Asokoro II, Abuja</span>
            <h1>A landmark address to come home to.</h1>
            <p className="lede">
              Spanning 100 hectares in the highlands of Asokoro II, Abuja, {ESTATE_NAME} pairs disciplined civil planning with modern residential architecture, landscaped green corridors, and serene family living.
            </p>
            <div className="button-row">
              <Link className="button" to="/residences">
                Explore residences &amp; floor plans <span aria-hidden="true">↗</span>
              </Link>
              <Link className="button button-glass" to="/contact">
                Speak with our team
              </Link>
            </div>
            <ul className="hero-highlights" aria-label="Key estate facts">
              <li><strong>100 Hectares</strong>Master-planned site</li>
              <li><strong>6 Residences</strong>Villas to apartments</li>
              <li><strong>2 Tracks</strong>Service &amp; Public plans</li>
            </ul>
          </div>

          <figure className="hero-media-card">
            <img
              src="/assets/images/sappers-arena.webp"
              width="1200"
              height="854"
              alt={`The Sappers Arena six-bedroom detached villa at ${ESTATE_NAME}`}
              fetchPriority="high"
            />
            <figcaption className="hero-glass-caption">
              <div>
                <strong>The Sappers Arena</strong>
                <span>Six-Bedroom Detached Villa · 3 Floors · 1,000 SQM</span>
              </div>
              <Link className="link-arrow" to="/residences#sappers-arena" style={{ marginTop: 0 }}>
                Floor plans
              </Link>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="section-small">
        <div className="wrap">
          <div className="metrics" aria-label="Estate highlights">
            <div className="metric"><strong>100 ha</strong><span>Master-planned highland site</span></div>
            <div className="metric"><strong>06 Styles</strong><span>Villas, duplexes, terraces &amp; flats</span></div>
            <div className="metric"><strong>2 to 6 BR</strong><span>Verified multi-level layouts</span></div>
            <div className="metric"><strong>Asokoro II</strong><span>Abuja residential district</span></div>
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="wrap">
          <p className="section-kicker">Signature residences</p>
          <h2>Six architectural homes. One planned community.</h2>
          <p className="lede">
            Every home at {ESTATE_NAME} is engineered around balanced room proportions, natural daylight, generous storage, and private off-street parking.
          </p>

          <div className="cards">
            {featured.map((item) => (
              <article className="residence-card" key={item.id}>
                <Link to={`/residences#${item.id}`}>
                  <div className="card-image">
                    <img
                      src={item.image}
                      width="1200"
                      height="854"
                      alt={item.alt}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="card-content">
                    <p className="eyebrow">{item.category} · {item.floorsLabel}</p>
                    <h3>{item.name}</h3>
                    <p>{item.shortDesc}</p>
                    <ul className="card-specs">
                      <li>{item.bedrooms}</li>
                      <li>{item.bathrooms}</li>
                      <li>{item.parking}</li>
                    </ul>
                    <span className="card-link">View specs &amp; floor plans</span>
                  </div>
                </Link>
              </article>
            ))}
          </div>

          <div className="button-row">
            <Link className="button" to="/residences">
              Explore all six residences &amp; pricing <span aria-hidden="true">↗</span>
            </Link>
            <Link className="button button-quiet" to="/community">
              View community masterplan
            </Link>
          </div>
        </div>
      </section>

      <section className="section-glass-band">
        <div className="wrap two-col">
          <div>
            <p className="section-kicker">The neighbourhood</p>
            <h2>Room to live. Space to belong.</h2>
            <p className="lede">
              Planned internal street networks, landscaped parks, dependable utilities, schools, and shared community spaces create an orderly sanctuary where families thrive.
            </p>
            <div className="button-row">
              <Link className="button" to="/community">
                Discover the community plan <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
          <div className="quote-panel">
            <blockquote>Security. Integrity. Comfort.</blockquote>
            <p>{ESTATE_NAME} · Asokoro II</p>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <p className="section-kicker">Project consortium</p>
          <h2>Built through institutional and private partnership.</h2>
          <p className="lede">
            Delivered through collaboration between the Nigerian Army, Sappers Engineering Nigerian Limited (SENL), and City Birds Group.
          </p>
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
      </section>

      <section className="cta-band section-small">
        <div className="wrap split">
          <div>
            <p className="section-kicker">Next step</p>
            <h2>Arrange an estate briefing or site inspection.</h2>
            <p>Speak directly with the {ESTATE_NAME} team in Asokoro, Abuja for unit availability and plot selection.</p>
          </div>
          <div className="button-row">
            <Link className="button button-light" to="/contact">
              Contact details &amp; enquiry <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
