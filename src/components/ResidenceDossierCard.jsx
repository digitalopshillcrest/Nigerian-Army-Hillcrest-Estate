import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function ResidenceDossierCard({ item, onZoom }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const currentView = item.views[activeIdx] || item.views[0];
  const isPlan = currentView.key !== 'exterior';

  return (
    <article className="dossier-card" id={item.id}>
      <div className="dossier-media-col">
        <div
          className={`dossier-media-stage ${isPlan ? 'is-plan' : ''} ${currentView.darkBg ? 'is-dark' : ''}`}
        >
          <img
            src={currentView.src}
            width="960"
            height="720"
            alt={`${item.name} ${currentView.label}`}
            loading="lazy"
            decoding="async"
          />
          <button
            type="button"
            className="view-zoom-btn"
            onClick={() => onZoom({ title: `${item.name} · ${currentView.label}`, src: currentView.src })}
          >
            Enlarge view
          </button>
        </div>

        <div className="view-switcher" role="tablist" aria-label={`${item.name} visual views`}>
          {item.views.map((view, idx) => (
            <button
              key={view.key}
              type="button"
              role="tab"
              aria-selected={idx === activeIdx}
              className={`view-tab ${idx === activeIdx ? 'is-active' : ''}`}
              onClick={() => setActiveIdx(idx)}
            >
              {view.label}
            </button>
          ))}
        </div>
      </div>

      <div className="dossier-body">
        <p className="eyebrow">{item.num} · {item.category} · {item.plotSize}</p>
        <h3>{item.name}</h3>
        <p>{item.inspiration}</p>

        <div className="spec-pills">
          <div className="spec-pill"><strong>{item.bedrooms}</strong><span>Bedrooms</span></div>
          <div className="spec-pill"><strong>{item.bathrooms}</strong><span>Bathrooms</span></div>
          <div className="spec-pill"><strong>{item.parking}</strong><span>Vehicle Space</span></div>
          <div className="spec-pill"><strong>{item.lounges}</strong><span>Living Zones</span></div>
          <div className="spec-pill"><strong>{item.kitchen}</strong><span>Kitchen Layout</span></div>
          <div className="spec-pill"><strong>{item.floorsLabel}</strong><span>{item.extras}</span></div>
        </div>

        <ul className="floor-notes">
          {item.floorNotes.map((note) => (
            <li key={note.level}>
              <strong>{note.level}:</strong> {note.detail}
            </li>
          ))}
        </ul>

        <div className="button-row" style={{ marginTop: '1.4rem' }}>
          <Link
            className="button"
            to={`/contact?topic=${encodeURIComponent(`${item.name} (${item.category})`)}`}
          >
            Request {item.name} details <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
