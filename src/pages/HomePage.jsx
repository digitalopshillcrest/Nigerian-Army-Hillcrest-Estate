import { Link } from 'react-router-dom';
import PageMeta from '../components/PageMeta';
import PartnerRibbon from '../components/PartnerRibbon';
import { ESTATE_NAME, RESIDENCES } from '../data/estateData';

const FEATURED_IDS = ['sappers-arena', 'queen-of-the-battle', 'vulcans-field'];

export default function HomePage() {
  const featured = RESIDENCES.filter((r) => FEATURED_IDS.includes(r.id));

  return (
    <div className="route-view">
      <PageMeta
        title={`${ESTATE_NAME} | Asokoro II, Abuja`}
        description="Discover Nigerian Army Hillcrest Estate in Asokoro II, Abuja: 100 hectares of master-planned living, six signature architectural residences, floor plans, and tranquil highland surroundings."
      />

      <section className="hero">
        <div className="hero-copy">
          <p className="section-kicker">{ESTATE_NAME} · Asokoro II</p>
          <h1>
            A landmark address to come home <em>to.</em>
          </h1>
          <p className="lede">
            Set across 100 hectares in the highlands of Asokoro II, Abuja, {ESTATE_NAME} pairs disciplined planning with modern residential architecture, landscaped green corridors, and serene family living.
          </p>
          <div className="button-row">
            <Link className="button button-light" to="/residences">
              Explore the residences <span aria-hidden="true">↗</span>
            </Link>
            <Link className="button button-outline-light" to="/contact">
              Speak with our team
            </Link>
          </div>
          <ul className="hero-highlights" aria-label="Key estate facts">
            <li><strong>100 Hectares</strong> Master-Planned Highland Site</li>
            <li><strong>06 Typologies</strong> From Villas to Apartments</li>
            <li><strong>Security · Integrity · Comfort</strong></li>
          </ul>
        </div>

        <figure className="hero-media">
          <img
            src="/assets/images/sappers-arena.webp"
            width="1200"
            height="854"
            alt={`The Sappers Arena six-bedroom detached villa at ${ESTATE_NAME}`}
            fetchPriority="high"
          />
          <figcaption className="image-label">The Sappers Arena · Six-Bedroom Villa</figcaption>
        </figure>
      </section>

      <PartnerRibbon />

      <div className="wrap metrics" aria-label="Estate highlights">
        <div className="metric"><strong>100 ha</strong><span>Planned highland community</span></div>
        <div className="metric"><strong>06</strong><span>Signature residence styles</span></div>
        <div className="metric"><strong>2 to 6 BR</strong><span>Villas, duplexes, terraces &amp; flats</span></div>
        <div className="metric"><strong>Asokoro II</strong><span>Elevated Abuja address</span></div>
      </div>

      <section>
        <div className="wrap">
          <p className="section-kicker">Signature residences</p>
          <h2>Six architectural homes. One distinguished community.</h2>
          <p className="lede">
            Every residence at {ESTATE_NAME} is purpose-designed around generous spatial planning, natural daylight, floor-by-floor privacy, and long-term structural resilience.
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
              Explore residences &amp; pricing <span aria-hidden="true">↗</span>
            </Link>
            <Link className="button button-quiet" to="/community">
              View community masterplan
            </Link>
          </div>
        </div>
      </section>

      <section className="section-forest">
        <div className="wrap two-col">
          <div>
            <p className="section-kicker">The neighbourhood</p>
            <h2>Room to live.<br />Space to belong.</h2>
            <p className="lede">
              Planned internal road networks, landscaped green corridors, dependable utilities, and dedicated communal spaces create a sanctuary where neighbours connect and families flourish in peace of mind.
            </p>
            <div className="button-row">
              <Link className="button button-light" to="/community">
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

      <section className="section-paper section-small">
        <div className="wrap two-col">
          <div>
            <p className="section-kicker">Location &amp; setting</p>
            <h2>Elevated above the everyday.</h2>
            <p className="lede">
              Positioned in the Asokoro II highlands, {ESTATE_NAME} enjoys rapid access to Abuja’s Central Business District alongside the calm privacy of elevated terrain.
            </p>
            <p>
              Close to diplomatic districts, international schools, healthcare centres, and commercial hubs, residents balance urban connectivity with quiet highland serenity.
            </p>
          </div>
          <div>
            <p className="section-kicker">Built on partnership</p>
            <h3>Three organizations. One enduring standard.</h3>
            <p className="lede">
              Delivered through collaboration between the Nigerian Army, Sappers Engineering Nigerian Limited (SENL), and City Birds Group.
            </p>
            <div className="button-row">
              <Link className="button" to="/partners">
                Meet our partners <span aria-hidden="true">↗</span>
              </Link>
              <Link className="button button-quiet" to="/vision">
                Read our vision
              </Link>
            </div>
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
