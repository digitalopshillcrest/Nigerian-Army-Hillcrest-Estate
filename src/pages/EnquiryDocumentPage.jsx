import { useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import PageMeta from '../components/PageMeta';
import { ESTATE_NAME, OFFICES, PARTNERS } from '../data/estateData';
import { buildWhatsappText, generateEnquiryDocBlob } from '../utils/docExport';

export default function EnquiryDocumentPage() {
  const { state } = useLocation();
  const [searchParams] = useSearchParams();
  const [notice, setNotice] = useState('');
  const [downloading, setDownloading] = useState(false);

  const data = {
    name: state?.name || searchParams.get('name') || '',
    phone: state?.phone || searchParams.get('phone') || '',
    track: state?.track || searchParams.get('track') || 'General Public',
    plan: state?.plan || searchParams.get('plan') || 'Outright',
    interest: state?.interest || searchParams.get('interest') || 'Diamond Villa (6-Bedroom Fully Detached Villa · 1,000 SQM)',
    message: state?.message || searchParams.get('message') || '',
    ref: state?.ref || searchParams.get('ref') || 'NAHE-DRAFT',
    date: state?.date || searchParams.get('date') || new Date().toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'long',
      year: 'numeric'
    })
  };

  const hasApplicant = Boolean(data.name && data.phone);
  const waHref = `https://wa.me/2349092777711?text=${encodeURIComponent(buildWhatsappText(data))}`;

  async function triggerDocDownload() {
    setDownloading(true);
    try {
      const blob = await generateEnquiryDocBlob(data);
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${data.ref}-Nigerian-Army-Hillcrest-Enquiry.doc`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
      return true;
    } finally {
      setDownloading(false);
    }
  }

  async function handleDownloadOnly() {
    await triggerDocDownload();
    setNotice(`Downloaded ${data.ref}-Nigerian-Army-Hillcrest-Enquiry.doc with the official three-partner letterhead.`);
  }

  async function handleDocAndWhatsapp() {
    await triggerDocDownload();
    setNotice('Your formatted .doc letterhead file has been downloaded. Attach it directly inside the WhatsApp conversation that opens.');
    window.open(waHref, '_blank', 'noopener,noreferrer');
  }

  const editParams = new URLSearchParams({
    name: data.name,
    phone: data.phone,
    track: data.track,
    plan: data.plan,
    topic: data.interest,
    message: data.message
  }).toString();

  return (
    <div className="route-view">
      <PageMeta
        title={`Official Enquiry Document | ${ESTATE_NAME}`}
        description="Official letterhead property enquiry document for Nigerian Army Hillcrest Estate with Microsoft Word (.doc) export and WhatsApp submission."
      />

      <section className="section-paper section-small">
        <div className="wrap">
          {!hasApplicant && (
            <div className="form-status no-print" style={{ marginBottom: '1.5rem' }}>
              <p>
                No applicant details were provided yet. Complete your enquiry on the{' '}
                <Link to="/contact">Contact page</Link> to populate your personalized letterhead document.
              </p>
            </div>
          )}

          <div className="doc-toolbar no-print">
            <div>
              <p className="section-kicker" style={{ marginBottom: '.25rem', display: 'block' }}>Official Enquiry Brief</p>
              <strong style={{ color: 'var(--ink)' }}>
                {hasApplicant ? `${data.name} (${data.ref})` : 'Letterhead Preview'}
              </strong>
            </div>
            <div className="doc-actions">
              <button
                type="button"
                className="button"
                id="doc-whatsapp-btn"
                disabled={downloading}
                onClick={handleDocAndWhatsapp}
              >
                {downloading ? 'Preparing .doc...' : 'Download .doc & Open WhatsApp ↗'}
              </button>
              <button
                type="button"
                className="button button-quiet"
                id="doc-download-btn"
                disabled={downloading}
                onClick={handleDownloadOnly}
              >
                Download .doc file
              </button>
              <a
                className="button button-quiet"
                id="whatsapp-direct-link"
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp text only ↗
              </a>
              <button
                type="button"
                className="button button-quiet"
                onClick={() => window.print()}
              >
                Print / Save PDF
              </button>
              <Link className="button button-quiet" to={`/contact?${editParams}`}>
                Edit enquiry
              </Link>
            </div>
          </div>

          {notice && (
            <div className="form-status no-print" role="status" aria-live="polite" style={{ marginBottom: '1.5rem' }}>
              {notice}
            </div>
          )}

          <article className="doc-sheet" aria-label="Official property enquiry letterhead document">
            <header className="doc-letterhead">
              <div className="doc-letterhead-logos">
                {PARTNERS.map((p) => (
                  <img
                    key={p.id}
                    className={
                      p.id === 'senl' ? 'logo-senl' : p.id === 'city-birds' ? 'logo-citybirds' : undefined
                    }
                    src={p.logo}
                    width={p.width}
                    height={p.height}
                    alt={p.name}
                  />
                ))}
              </div>
              <div className="doc-letterhead-org">
                <strong>{ESTATE_NAME.toUpperCase()}</strong>
                <span>Asokoro II, Abuja · Federal Capital Territory</span>
                <span>Nigerian Army · SENL · City Birds Group</span>
              </div>
            </header>

            <div className="doc-meta-row">
              <span><strong>Reference:</strong> {data.ref}</span>
              <span><strong>Date:</strong> {data.date}</span>
            </div>

            <div style={{ marginTop: '1.25rem', fontSize: '.9rem' }}>
              <strong>To:</strong> The Allocation &amp; Marketing Desk<br />
              {ESTATE_NAME}<br />
              Plot 1911 Queen Idia Street, Asokoro, Abuja
            </div>

            <div className="doc-title">Official Property Allocation &amp; Enquiry Brief</div>

            <table className="doc-table">
              <tbody>
                <tr>
                  <th>Applicant Full Name</th>
                  <td>{data.name || 'Pending applicant entry'}</td>
                </tr>
                <tr>
                  <th>Phone / WhatsApp Number</th>
                  <td>{data.phone || 'Pending telephone entry'}</td>
                </tr>
                <tr>
                  <th>Eligibility Track</th>
                  <td>{data.track}</td>
                </tr>
                <tr>
                  <th>Payment Schedule Preference</th>
                  <td>{data.plan}</td>
                </tr>
                <tr>
                  <th>Selected Residence / Topic</th>
                  <td>{data.interest}</td>
                </tr>
              </tbody>
            </table>

            <p style={{ margin: '1.5rem 0 .4rem', fontWeight: 600, fontSize: '.9rem' }}>
              Applicant Notes &amp; Enquiry Message
            </p>
            <div className="doc-message-box">
              {data.message || 'Requesting allocation guidelines, current availability, and site inspection scheduling.'}
            </div>

            <footer className="doc-letterhead-footer">
              {OFFICES.map((office) => (
                <div key={office.city}>
                  <strong>{office.city}</strong>
                  <span>{office.entity}</span><br />
                  <span>{office.address}</span><br />
                  <span>Tel: {office.phones.join(' | ')}</span>
                </div>
              ))}
            </footer>
          </article>
        </div>
      </section>
    </div>
  );
}
