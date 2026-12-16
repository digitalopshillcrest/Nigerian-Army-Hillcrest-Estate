import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageMeta from '../components/PageMeta';
import ResidenceDossierCard from '../components/ResidenceDossierCard';
import PricingSchedule from '../components/PricingSchedule';
import FloorPlanModal from '../components/FloorPlanModal';
import { ESTATE_NAME, RESIDENCES } from '../data/estateData';

const FILTERS = [
  { id: 'all', label: 'All Six Typologies' },
  { id: 'villas', label: 'Villas' },
  { id: 'duplexes', label: 'Detached Duplexes' },
  { id: 'terraces', label: 'Terraces & Semi-Detached' },
  { id: 'apartments', label: 'Apartments' }
];

export default function ResidencesPage() {
  const [filter, setFilter] = useState('all');
  const [modalMedia, setModalMedia] = useState(null);

  const visibleResidences =
    filter === 'all' ? RESIDENCES : RESIDENCES.filter((r) => r.filterGroup === filter);

  return (
    <div className="route-view">
      <PageMeta
        title={`Residences & Floor Plans | ${ESTATE_NAME}`}
        description="Explore all six architectural residences, interactive Ground, First, and Second floor plans, and Service Personnel vs General Public allocation pricing at Nigerian Army Hillcrest Estate."
      />

      <section className="page-intro">
        <div className="wrap">
          <p className="section-kicker">{ESTATE_NAME} · Architectural Collection</p>
          <h1>Six homes.<br />One community.</h1>
          <p>
            Inspect exterior elevations alongside Ground, First, and Second floor layouts, room-by-room spatial dimensions, and flexible plot or semi-finished pricing tracks.
          </p>
        </div>
      </section>

      <section>
        <div className="wrap">
          <p className="section-kicker">Interactive residences &amp; floor plans</p>
          <h2>Explore every typology.</h2>
          <p className="lede">
            Filter by residence format or switch between exterior elevation and floor-plan views inside each home dossier.
          </p>

          <div className="filter-bar" role="group" aria-label="Filter residences by category">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                className={`tab-btn ${filter === f.id ? 'is-active' : ''}`}
                aria-pressed={filter === f.id}
                onClick={() => setFilter(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="dossier-list">
            {visibleResidences.map((item) => (
              <ResidenceDossierCard key={item.id} item={item} onZoom={setModalMedia} />
            ))}
          </div>
        </div>
      </section>

      <PricingSchedule />

      <section className="cta-band section-small">
        <div className="wrap split">
          <div>
            <p className="section-kicker">Make it yours</p>
            <h2>Find your {ESTATE_NAME} home.</h2>
            <p>Talk with our team about plot selection, payment milestones, and guided visits in Asokoro II.</p>
          </div>
          <div className="button-row">
            <Link className="button button-light" to="/contact">
              Speak with our team <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>

      <FloorPlanModal media={modalMedia} onClose={() => setModalMedia(null)} />
    </div>
  );
}
