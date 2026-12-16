import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageMeta from '../components/PageMeta';
import FloorPlanModal from '../components/FloorPlanModal';
import { ESTATE_NAME, PHASE1_PLOTS } from '../data/estateData';

export default function CommunityPage() {
  const [modalMedia, setModalMedia] = useState(null);
  const totalPlots = PHASE1_PLOTS.reduce((acc, row) => acc + row.count, 0);

  return (
    <div className="route-view">
      <PageMeta
        title={`Community Plan & Masterplan | ${ESTATE_NAME}`}
        description="Explore Nigerian Army Hillcrest Estate landscaped corridors, internal road networks, utilities, Phase 1 plot layout, and community amenities in Asokoro II, Abuja."
      />

      <section className="page-intro">
        <div className="wrap">
          <p className="section-kicker">Life at {ESTATE_NAME}</p>
          <h1>Considered beyond the home.</h1>
          <p>
            Across 100 hectares in Asokoro II, planned phases integrate schools, shopping centres, green parks, dependable civil utilities, and orderly residential clusters.
          </p>
        </div>
      </section>

      <section className="section-glass-band">
        <div className="wrap">
          <p className="section-kicker">The neighbourhood framework</p>
          <h2>Part of a wider master plan.</h2>
          <p className="lede">
            Every street, utility corridor, landscaped park, and residential cluster at {ESTATE_NAME} is engineered for orderly everyday living.
          </p>
          <div className="feature-list">
            <article className="feature"><span className="feature-num">01</span><div><h3>Connected internal roads</h3><p>Well-planned street networks connect every residential cluster smoothly to arterial estate avenues.</p></div></article>
            <article className="feature"><span className="feature-num">02</span><div><h3>Landscaped green surroundings</h3><p>Elevated highland contours, dedicated parks, and open green spaces bring calm throughout the community.</p></div></article>
            <article className="feature"><span className="feature-num">03</span><div><h3>Dependable utilities</h3><p>Serviced plots and modern civil infrastructure engineering support reliable power, water, and drainage systems.</p></div></article>
            <article className="feature"><span className="feature-num">04</span><div><h3>Schools &amp; commercial hubs</h3><p>Master-planned sites allocate dedicated parcels for community schools, shopping centres, and everyday convenience.</p></div></article>
            <article className="feature"><span className="feature-num">05</span><div><h3>Shared community amenities</h3><p>Neighbourhood recreational zones encourage resident wellness, interaction, and strong social cohesion.</p></div></article>
            <article className="feature"><span className="feature-num">06</span><div><h3>Controlled perimeter security</h3><p>Disciplined estate access management provides confidence and peace of mind around the clock.</p></div></article>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <p className="section-kicker">Masterplan &amp; cadastral layout</p>
          <h2>100-hectare phased development.</h2>
          <p className="lede">
            Designed at 1:2500 cadastral scale across Phases 1, 2, and 3, featuring residential enclaves alongside dedicated school sites, shopping centres, a 4,625 sqm park and garden, and an open recreation reserve.
          </p>

          <div className="two-col" style={{ marginTop: '2.2rem', alignItems: 'start' }}>
            <figure className="photo-frame" style={{ background: '#ffffff', border: '1px solid var(--line)' }}>
              <img
                src="/assets/images/masterplan-phase1.webp"
                width="1400"
                height="990"
                alt={`${ESTATE_NAME} 100-hectare phased site masterplan`}
                style={{ objectFit: 'contain', background: '#ffffff' }}
                loading="lazy"
                decoding="async"
              />
              <figcaption style={{ padding: '.85rem 1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', borderTop: '1px solid var(--line)' }}>
                <span>Asokoro II Site Masterplan · Scale 1:2500 (Phases 1 to 3)</span>
                <button
                  type="button"
                  className="tab-btn"
                  onClick={() => setModalMedia({ title: `${ESTATE_NAME} · Masterplan Layout (100 Hectares)`, src: '/assets/images/masterplan-phase1.webp' })}
                >
                  Inspect full map
                </button>
              </figcaption>
            </figure>

            <div>
              <h3 style={{ marginBottom: '.65rem' }}>Phase 1 parcel breakdown</h3>
              <p style={{ color: 'var(--muted)', fontSize: '.92rem' }}>
                Phase 1 encompasses {totalPlots} primary residential allocations distributed across six plot classifications.
              </p>
              <div className="table-scroll" style={{ marginTop: '1rem' }}>
                <table className="spec-table" style={{ minWidth: '0' }}>
                  <thead>
                    <tr>
                      <th>Zone</th>
                      <th>Plot Size</th>
                      <th>Building Classification</th>
                      <th>Parcels</th>
                    </tr>
                  </thead>
                  <tbody>
                    {PHASE1_PLOTS.map((row) => (
                      <tr key={row.code}>
                        <td><strong>{row.code}</strong></td>
                        <td>{row.size}</td>
                        <td>{row.description}</td>
                        <td><strong>{row.count}</strong></td>
                      </tr>
                    ))}
                    <tr>
                      <td colSpan={3}><strong>Phase 1 Analyzed Total</strong></td>
                      <td><strong>{totalPlots}</strong></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-band section-small">
        <div className="wrap split">
          <div>
            <p className="section-kicker">Discover the residences</p>
            <h2>Find your place at {ESTATE_NAME}.</h2>
            <p>Explore our six signature home collections, inspect floor plans, and review allocation schedules.</p>
          </div>
          <div className="button-row">
            <Link className="button button-light" to="/residences">
              Explore residences <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>

      <FloorPlanModal media={modalMedia} onClose={() => setModalMedia(null)} />
    </div>
  );
}
