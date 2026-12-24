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
          <h1>More than the homes.</h1>
          <p>
            The plan for the 100 hectares includes schools, shopping centres, parks and utilities.
          </p>
        </div>
      </section>

      <section className="section-glass-band">
        <div className="wrap">
          <p className="section-kicker">The neighbourhood framework</p>
          <h2>Part of a wider master plan.</h2>
          <p className="lede">
            Roads, utilities, parks and homes are planned together.
          </p>
          <div className="feature-list">
            <article className="feature"><div><h3>Connected internal roads</h3><p>Streets link every group of homes to the main estate roads.</p></div></article>
            <article className="feature"><div><h3>Parks and open space</h3><p>The plan sets land aside for parks and open green space.</p></div></article>
            <article className="feature"><div><h3>Utilities</h3><p>Serviced plots, with power, water and drainage in the plan.</p></div></article>
            <article className="feature"><div><h3>Schools and shops</h3><p>Plots are set aside for schools and shopping centres.</p></div></article>
            <article className="feature"><div><h3>Recreation</h3><p>The plan has shared recreation areas for residents.</p></div></article>
            <article className="feature"><div><h3>Controlled entry</h3><p>Entry to the estate is managed.</p></div></article>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <p className="section-kicker">Masterplan &amp; cadastral layout</p>
          <h2>100-hectare phased development.</h2>
          <p className="lede">
            Designed at 1:2500 cadastral scale across Phases 1, 2, and 3, with homes, school sites, shopping centres, a 4,625 sqm park and garden, and an open recreation reserve.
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
                Phase 1 has {totalPlots} plots of six kinds.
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
                      <td colSpan={3}><strong>Phase 1 total</strong></td>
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
            <p>Compare the six homes, their floor plans and their prices.</p>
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
