import { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import PageMeta from '../components/PageMeta';
import { ESTATE_NAME, OFFICES } from '../data/estateData';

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

export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const initialTopic = searchParams.get('topic') || '';
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [interest, setInterest] = useState(initialTopic);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(null);
  const formRef = useRef(null);
  const waBtnRef = useRef(null);

  useEffect(() => {
    if (initialTopic) {
      setInterest(initialTopic);
    }
  }, [initialTopic]);

  const topicList = interest && !TOPICS.includes(interest) ? [interest, ...TOPICS] : TOPICS;

  function handleSubmit(e) {
    e.preventDefault();
    if (formRef.current && !formRef.current.reportValidity()) return;

    const payload = [
      `${ESTATE_NAME} enquiry`,
      '',
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      `Interest: ${interest}`,
      `Message: ${message.trim() || 'No additional message'}`
    ].join('\n');

    setSubmitted({
      whatsappHref: `https://wa.me/2349092777711?text=${encodeURIComponent(payload)}`,
      mailtoHref: `mailto:info@senl.ng?subject=${encodeURIComponent(`${ESTATE_NAME} Enquiry: ${interest}`)}&body=${encodeURIComponent(payload)}`
    });

    setTimeout(() => waBtnRef.current?.focus(), 40);
  }

  return (
    <div className="route-view">
      <PageMeta
        title={`Contact Us | ${ESTATE_NAME}`}
        description="Contact the Nigerian Army Hillcrest Estate team in Abuja and Lagos for residence specifications, pricing schedules, and site inspections."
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
            <p className="section-kicker">Project offices</p>
            <h2>Visit or call our team.</h2>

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
                    Directions in Google Maps
                  </a>
                </p>
              </div>
            ))}
          </div>

          <form className="form" id="enquiry-form" ref={formRef} onSubmit={handleSubmit}>
            <p className="section-kicker">Property enquiry</p>
            <h2>What would you like to know?</h2>
            <p className="form-intro">
              Share your preferred residence typology or allocation track. Review your formatted message and choose WhatsApp or email to send.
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
                pattern="[0-9]{8,15}"
                aria-describedby="phone-hint"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
              <span className="hint" id="phone-hint">
                Enter 8 to 15 digits, including your country code if needed.
              </span>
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

            <button className="button" type="submit">
              Prepare enquiry <span aria-hidden="true">↗</span>
            </button>

            {submitted && (
              <div className="form-status" id="form-status" role="status" aria-live="polite" tabIndex={-1}>
                <p>
                  Your enquiry is ready. Review and send using WhatsApp or your default email client below. Details remain in your browser until you send.
                </p>
                <a
                  ref={waBtnRef}
                  className="button"
                  id="whatsapp-link"
                  href={submitted.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Send via WhatsApp <span aria-hidden="true">↗</span>
                </a>
                <a className="button button-quiet" href={submitted.mailtoHref}>
                  Send via Email <span aria-hidden="true">↗</span>
                </a>
              </div>
            )}

            <p className="caption" style={{ margin: '1rem 0 0' }}>
              Your details remain local in your browser until you choose a channel. See our <Link to="/privacy">Privacy Policy</Link>.
            </p>
          </form>
        </div>
      </section>
    </div>
  );
}
