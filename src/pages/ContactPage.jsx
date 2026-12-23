import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import PageMeta from '../components/PageMeta';
import { ESTATE_NAME, ESTATE_SITE_LOCATION, OFFICES } from '../data/estateData';
import { buildWhatsappText, downloadEnquiryPdfSync, preloadLetterheadLogos } from '../utils/pdfExport';

const TOPICS = [
  'Diamond Villa (6-Bedroom Fully Detached Villa · 1,000 SQM)',
  'Sapphire Duplex (5-Bedroom Fully Detached Duplex · 700 SQM)',
  'Emerald Residence (4-Bedroom Fully Detached Duplex · 500 SQM)',
  "Ruby Residence (3-Bedroom Semi-Detached Duplex with BQ · 350 SQM)",
  'Onyx Terrace (4-Bedroom Terrace Homes · 1,000 SQM)',
  'Opal Apartments (2-Bedroom Apartments · 1,000 SQM)',
  'Serviced plots & allocation pricing',
  'Site inspection request',
  'General estate enquiry'
];

const TRACKS = ['Service Personnel', 'General Public', 'Corporate / Institutional'];
const PLANS = ['Outright Purchase', '3 Months Instalment', '6 Months Instalment', '12 Months Instalment', 'To be discussed'];

// 8 to 15 digits, with an optional leading + and spaces, hyphens or brackets between them
const PHONE_PATTERN = String.raw`\s*\+?\(?[0-9](?:[\s\-\(\)]*[0-9]){7,14}\s*`;

export default function ContactPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const initialTopic = searchParams.get('topic') || '';
  const initialTrack = searchParams.get('track') || 'General Public';
  const initialPlan = searchParams.get('plan') || 'Outright Purchase';

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [track, setTrack] = useState(initialTrack);
  const [plan, setPlan] = useState(initialPlan);
  const [interest, setInterest] = useState(initialTopic);
  const [message, setMessage] = useState('');
  const [logos, setLogos] = useState(null);
  const [ready, setReady] = useState(false);
  const formRef = useRef(null);

  useEffect(() => {
    // Until React takes over, a native submit would put the applicant's details in the URL
    setReady(true);
    preloadLetterheadLogos().then(setLogos);
  }, []);

  useEffect(() => {
    if (initialTopic) setInterest(initialTopic);
    if (searchParams.get('track')) setTrack(searchParams.get('track'));
    if (searchParams.get('plan')) setPlan(searchParams.get('plan'));
  }, [initialTopic, searchParams]);

  const topicList = interest && !TOPICS.includes(interest) ? [interest, ...TOPICS] : TOPICS;
  const trackList = track && !TRACKS.includes(track) ? [track, ...TRACKS] : TRACKS;
  const planList = plan && !PLANS.includes(plan) ? [plan, ...PLANS] : PLANS;

  function handleSubmit(e) {
    e.preventDefault();
    if (formRef.current && !formRef.current.reportValidity()) return;

    const now = new Date();
    const ref = `NAHE-${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}-${String(now.getHours()).padStart(2, '0')}${String(now.getMinutes()).padStart(2, '0')}`;
    const date = now.toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' });

    const entry = {
      name: name.trim(),
      phone: phone.trim(),
      track,
      plan,
      interest,
      message: message.trim(),
      ref,
      date
    };

    // Silently generate and download official three-logo PDF behind the scenes
    downloadEnquiryPdfSync(entry, logos);

    // Open WhatsApp with pre-filled enquiry summary in the same user click gesture
    const waHref = `https://wa.me/2349092777711?text=${encodeURIComponent(buildWhatsappText(entry))}`;
    window.open(waHref, '_blank', 'noopener,noreferrer');

    // Pass details in history state only, so they never appear in the URL
    navigate('/enquiry-document', { state: entry });
  }

  return (
    <div className="route-view">
      <PageMeta
        title={`Contact Us | ${ESTATE_NAME}`}
        description="Contact the Nigerian Army Hillcrest Estate team in Abuja and Lagos for residence specifications, pricing schedules, driving directions, and property enquiries."
      />

      <section className="page-intro">
        <div className="wrap">
          <p className="section-kicker">Contact {ESTATE_NAME}</p>
          <h1>Let’s talk about home.</h1>
          <p>
            Speak with our offices in Abuja or Lagos for unit availability, allocation options, and guided site visits in Asokoro II.
          </p>
        </div>
      </section>

      <section>
        <div className="wrap contact-layout">
          <div>
            <p className="section-kicker">Locations &amp; Directions</p>
            <h2>Visit or call our team.</h2>

            <div className="contact-card">
              <h3>{ESTATE_SITE_LOCATION.name}</h3>
              <address>
                {ESTATE_SITE_LOCATION.entity}<br />
                {ESTATE_SITE_LOCATION.address}<br />
                <span className="caption">Coordinates: {ESTATE_SITE_LOCATION.coordsLabel}</span>
              </address>
              <p style={{ marginTop: '.55rem' }}>
                <a className="link-arrow" href={ESTATE_SITE_LOCATION.directionsUrl} target="_blank" rel="noopener noreferrer">
                  Get Driving Directions
                </a>
              </p>
            </div>

            {OFFICES.map((office) => (
              <div className="contact-card" key={office.city}>
                <h3>{office.city}</h3>
                <address>
                  {office.entity}<br />
                  {office.address}<br />
                  <span className="caption">{office.landmark}</span>
                </address>
                <p style={{ marginTop: '.65rem' }}>
                  {office.phones.map((num, idx) => (
                    <span key={num}>
                      {idx > 0 && <br />}
                      <a href={`tel:${num.replace(/\s+/g, '')}`}>{num}</a>
                    </span>
                  ))}
                </p>
                <p style={{ marginTop: '.5rem' }}>
                  <a className="link-arrow" href={office.mapsUrl} target="_blank" rel="noopener noreferrer">
                    Get Driving Directions
                  </a>
                </p>
              </div>
            ))}
          </div>

          <form className="form" id="enquiry-form" ref={formRef} onSubmit={handleSubmit}>
            <p className="section-kicker">Property enquiry</p>
            <h2>Send an enquiry.</h2>
            <p className="form-intro">
              Complete your details below and press Send to save your official PDF brief automatically and continue into WhatsApp.
            </p>

            <div className="field">
              <label htmlFor="name">Your name</label>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                minLength={2}
                maxLength={80}
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="phone">Phone or WhatsApp number</label>
              <input
                id="phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                inputMode="tel"
                pattern={PHONE_PATTERN}
                title="Enter 8 to 15 digits, for example 0801 234 5678 or +234 801 234 5678."
                aria-describedby="phone-hint"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
              <span className="hint" id="phone-hint">
                For example 0801 234 5678 or +234 801 234 5678.
              </span>
            </div>

            <div className="field">
              <label htmlFor="track">Eligibility track</label>
              <select
                id="track"
                name="track"
                value={track}
                onChange={(e) => setTrack(e.target.value)}
                required
              >
                {trackList.map((item) => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </select>
            </div>

            <div className="field">
              <label htmlFor="plan">Payment preference</label>
              <select
                id="plan"
                name="plan"
                value={plan}
                onChange={(e) => setPlan(e.target.value)}
                required
              >
                {planList.map((item) => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </select>
            </div>

            <div className="field">
              <label htmlFor="interest">Residence or topic</label>
              <select
                id="interest"
                name="interest"
                value={interest}
                onChange={(e) => setInterest(e.target.value)}
                required
              >
                <option value="">Select a topic</option>
                {topicList.map((topic) => (
                  <option key={topic} value={topic}>{topic}</option>
                ))}
              </select>
            </div>

            <div className="field">
              <label htmlFor="message">Message <span className="hint">(optional)</span></label>
              <textarea
                id="message"
                name="message"
                maxLength={1200}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>

            <button className="button" type="submit" disabled={!ready}>
              Send <span aria-hidden="true">↗</span>
            </button>

            <p className="caption" style={{ margin: '1rem 0 0' }}>
              Your official PDF brief downloads automatically and remains local in this browser. Attach the downloaded PDF in WhatsApp when prompted. See our <Link to="/privacy">Privacy Policy</Link>.
            </p>
          </form>
        </div>
      </section>
    </div>
  );
}
