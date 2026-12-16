import { PARTNERS } from '../data/estateData';

export default function PartnerRibbon() {
  return (
    <section className="partner-ribbon section-small" aria-label="Development partnership">
      <div className="wrap partner-ribbon-inner">
        <p className="partner-ribbon-label">In partnership with</p>
        <div className="partner-ribbon-logos">
          {PARTNERS.map((p) => (
            <figure
              key={p.id}
              className={`partner-mark ${p.id === 'senl' ? 'partner-mark-senl' : ''} ${p.id === 'city-birds' ? 'partner-mark-citybirds' : ''}`}
            >
              <img src={p.logo} width={p.width} height={p.height} alt={p.name} />
              <figcaption className="partner-mark-caption">
                {p.shortName || p.name}
                <span>{p.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
