import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PRICING_DATA } from '../data/estateData';

export default function PricingSchedule() {
  const [buyerTrack, setBuyerTrack] = useState('service');
  const [productType, setProductType] = useState('servicedPlots');

  const track = PRICING_DATA[buyerTrack];
  const rows = track[productType];

  return (
    <section className="section-paper" id="pricing">
      <div className="wrap">
        <p className="section-kicker">Allocation &amp; payment options</p>
        <h2>Pricing schedule.</h2>
        <p className="lede">
          Compare outright purchase and structured 3-month, 6-month, or 12-month instalment plans across serviced residential plots and semi-finished homes.
        </p>

        <div className="filter-bar" role="group" aria-label="Buyer eligibility track">
          <button
            type="button"
            className={`tab-btn ${buyerTrack === 'service' ? 'is-active' : ''}`}
            aria-pressed={buyerTrack === 'service'}
            onClick={() => setBuyerTrack('service')}
          >
            Service Personnel
          </button>
          <button
            type="button"
            className={`tab-btn ${buyerTrack === 'public' ? 'is-active' : ''}`}
            aria-pressed={buyerTrack === 'public'}
            onClick={() => setBuyerTrack('public')}
          >
            General Public
          </button>
        </div>

        <div className="filter-bar" role="group" aria-label="Property delivery stage" style={{ marginTop: '.75rem' }}>
          <button
            type="button"
            className={`tab-btn ${productType === 'servicedPlots' ? 'is-active' : ''}`}
            aria-pressed={productType === 'servicedPlots'}
            onClick={() => setProductType('servicedPlots')}
          >
            Serviced Plots
          </button>
          <button
            type="button"
            className={`tab-btn ${productType === 'semiFinished' ? 'is-active' : ''}`}
            aria-pressed={productType === 'semiFinished'}
            onClick={() => setProductType('semiFinished')}
          >
            Semi-Finished Houses
          </button>
        </div>

        <div className="table-scroll">
          <table className="spec-table">
            <thead>
              <tr>
                <th>S/N</th>
                <th>Building Type</th>
                <th>Plot Allocation</th>
                <th>Outright Price</th>
                <th>3 Months</th>
                <th>6 Months</th>
                <th>12 Months</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={`${buyerTrack}-${productType}-${row.sn}`}>
                  <td>{row.sn}</td>
                  <td><strong>{row.type}</strong></td>
                  <td>{row.plot}</td>
                  <td><strong>{row.outright}</strong></td>
                  <td>{row.m3}</td>
                  <td>{row.m6}</td>
                  <td>{row.m12}</td>
                  <td>
                    <Link
                      to={`/contact?topic=${encodeURIComponent(`${productType === 'servicedPlots' ? 'Serviced Plot' : 'Semi-Finished House'} | ${row.type}`)}&track=${encodeURIComponent(track.label)}`}
                      className="link-arrow"
                      style={{ marginTop: 0 }}
                    >
                      Enquire
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="caption" style={{ marginTop: '1rem' }}>
          Schedule reflects published project allocation figures for {track.label}. Contact the Abuja office for plot selection and formal offer documentation.
        </p>
      </div>
    </section>
  );
}
