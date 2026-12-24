import { Link } from 'react-router-dom';
import PageMeta from '../components/PageMeta';
import { ESTATE_NAME } from '../data/estateData';

export default function VisionPage() {
  return (
    <div className="route-view">
      <PageMeta
        title={`Vision & Setting | ${ESTATE_NAME}`}
        description="The plan and location of Nigerian Army Hillcrest Estate in Asokoro II, Abuja."
      />

      <section className="page-intro">
        <div className="wrap">
          <p className="section-kicker">{ESTATE_NAME} · Asokoro II</p>
          <h1>The plan and the place.</h1>
          <p>
            A 100-hectare planned estate on high ground in Asokoro II, Abuja.
          </p>
        </div>
      </section>

      <section>
        <div className="wrap two-col">
          <div>
            <p className="section-kicker">The vision</p>
            <h2>One estate, planned as a whole.</h2>
            <p className="lede">
              {ESTATE_NAME} is planned as a quiet, secure place to live.
            </p>
            <p>
              The 100 hectares hold six types of home, green areas, utilities and shared amenities.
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
            <figcaption>Sapphire Duplex · {ESTATE_NAME}</figcaption>
          </figure>
        </div>
      </section>

      <section className="section-paper">
        <div className="wrap">
          <p className="section-kicker">Location</p>
          <h2>Asokoro II, Abuja.</h2>
          <p className="lede">
            {ESTATE_NAME} is on the Asokoro II highlands, near Abuja’s government offices, embassies, international schools, hospitals and business districts.
          </p>
          <div className="metrics" style={{ marginTop: '2.5rem', border: '1px solid var(--line)' }}>
            <div className="metric"><strong>Asokoro II</strong><span>Highlands corridor, Abuja</span></div>
            <div className="metric"><strong>100 ha</strong><span>Master-planned community</span></div>
            <div className="metric"><strong>6 Styles</strong><span>Villas, duplexes, terraces &amp; flats</span></div>
            <div className="metric"><strong>2 Tracks</strong><span>Service Personnel &amp; General Public</span></div>
          </div>
        </div>
      </section>

      <section className="section-glass-band">
        <div className="wrap two-col">
          <div>
            <p className="section-kicker">Core values</p>
            <h2>Security. Integrity. Comfort.</h2>
            <p className="lede">
              These are the three things the estate is planned around.
            </p>
            <div className="button-row">
              <Link className="button" to="/residences">
                Explore the residences <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
          <div className="quote-panel">
            <blockquote>On the Asokoro II highlands, Abuja.</blockquote>
            <p>{ESTATE_NAME}</p>
          </div>
        </div>
      </section>

      <section className="cta-band section-small">
        <div className="wrap split">
          <div>
            <p className="section-kicker">Arrange a briefing</p>
            <h2>See {ESTATE_NAME} in person.</h2>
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
