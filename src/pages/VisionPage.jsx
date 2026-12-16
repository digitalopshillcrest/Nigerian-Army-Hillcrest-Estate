import { Link } from 'react-router-dom';
import PageMeta from '../components/PageMeta';
import { ESTATE_NAME } from '../data/estateData';

export default function VisionPage() {
  return (
    <div className="route-view">
      <PageMeta
        title={`Vision & Setting | ${ESTATE_NAME}`}
        description="Discover the vision and highland setting of Nigerian Army Hillcrest Estate in Asokoro II, Abuja."
      />

      <section className="page-intro">
        <div className="wrap">
          <p className="section-kicker">{ESTATE_NAME} · Asokoro II</p>
          <h1>A place shaped by discipline and calm.</h1>
          <p>
            Discover a 100-hectare master-planned residential community set on elevated terrain in Asokoro II, Abuja.
          </p>
        </div>
      </section>

      <section>
        <div className="wrap two-col">
          <div>
            <p className="section-kicker">The vision</p>
            <h2>A distinguished residential address.</h2>
            <p className="lede">
              {ESTATE_NAME} is conceived as a serene, secure sanctuary where security, integrity, and architectural elegance work together in daily life.
            </p>
            <p>
              Across 100 hectares of elevated topography, the development integrates six signature home typologies, manicured green areas, resilient civil utilities, and welcoming neighbourhood amenities.
            </p>
            <Link className="link-arrow" to="/community">
              Explore the community masterplan
            </Link>
          </div>
          <figure className="photo-frame">
            <img
              src="/assets/images/queen-of-the-battle.webp"
              width="1200"
              height="854"
              alt={`Contemporary detached duplex residence at ${ESTATE_NAME}`}
              loading="lazy"
              decoding="async"
            />
            <figcaption>The Queen of the Battle · {ESTATE_NAME}</figcaption>
          </figure>
        </div>
      </section>

      <section className="section-paper">
        <div className="wrap">
          <p className="section-kicker">Location</p>
          <h2>Asokoro II, Abuja.</h2>
          <p className="lede">
            Positioned in the Asokoro II highlands, {ESTATE_NAME} offers panoramic surroundings with direct connectivity to Abuja’s civic institutions, diplomatic corridor, international schools, healthcare facilities, and business districts.
          </p>
          <div className="metrics" style={{ marginTop: '2.5rem', border: '1px solid var(--line)' }}>
            <div className="metric"><strong>Asokoro II</strong><span>Highlands corridor, Abuja</span></div>
            <div className="metric"><strong>100 ha</strong><span>Master-planned community</span></div>
            <div className="metric"><strong>6 Styles</strong><span>Villas, duplexes, terraces &amp; flats</span></div>
            <div className="metric"><strong>2 Tracks</strong><span>Service Personnel &amp; General Public</span></div>
          </div>
        </div>
      </section>

      <section className="section-forest">
        <div className="wrap two-col">
          <div>
            <p className="section-kicker">Core values</p>
            <h2>Security. Integrity. Comfort.</h2>
            <p className="lede">
              A lasting community where children grow safely, neighbours build lifelong trust, and every home stands as an enduring investment in residential quality.
            </p>
            <div className="button-row">
              <Link className="button button-light" to="/residences">
                Explore the residences <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
          <div className="quote-panel">
            <blockquote>Elevated by nature. Defined by excellence.</blockquote>
            <p>{ESTATE_NAME}</p>
          </div>
        </div>
      </section>

      <section className="cta-band section-small">
        <div className="wrap split">
          <div>
            <p className="section-kicker">Arrange a briefing</p>
            <h2>Discover {ESTATE_NAME} in person.</h2>
            <p>Contact our office in Asokoro, Abuja to review site plans and current residence availability.</p>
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
