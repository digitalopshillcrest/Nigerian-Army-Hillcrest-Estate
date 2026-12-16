import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import PageMeta from '../components/PageMeta';
import { ESTATE_NAME, PARTNERS, RESIDENCES } from '../data/estateData';

const FEATURED_IDS = ['sapphire-duplex', 'emerald-residence', 'onyx-terrace'];

export default function HomePage() {
  const featured = RESIDENCES.filter((r) => FEATURED_IDS.includes(r.id));
  const videoRef = useRef(null);
  const [videoPlaying, setVideoPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;

    const conn = navigator.connection || {};
    const slow = /(^|-)2g$/.test(conn.effectiveType || '');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || conn.saveData || slow) return undefined;

    video.src = '/assets/video/site-video.mp4';
    video.load();
    const attempt = video.play();
    if (attempt && typeof attempt.catch === 'function') {
      attempt.catch(() => {});
    }
    return undefined;
  }, []);

  return (
    <div className="route-view">
      <PageMeta
        title={`${ESTATE_NAME} | Asokoro II, Abuja`}
        description="Discover Nigerian Army Hillcrest Estate in Asokoro II, Abuja: 100 hectares of master-planned living, six signature architectural residences, floor plans, and allocation schedules."
      />

      <section className="hero">
        <div className="hero-media">
          <video
            ref={videoRef}
            className={videoPlaying ? 'is-playing' : undefined}
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
            tabIndex={-1}
            onPlaying={() => setVideoPlaying(true)}
          />
        </div>
        <div className="wrap">
          <div className="hero-inner">
            <h1>A landmark Address. A lifestyle without compromise.</h1>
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
          </div>
        </div>
      </section>

      <section>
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
