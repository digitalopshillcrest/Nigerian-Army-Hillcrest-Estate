import { Link } from 'react-router-dom';
import PageMeta from '../components/PageMeta';
import { ESTATE_NAME } from '../data/estateData';

export default function PrivacyPage() {
  return (
    <div className="route-view">
      <PageMeta
        title={`Privacy Policy | ${ESTATE_NAME}`}
        description="Privacy policy and enquiry data handling guidelines for Nigerian Army Hillcrest Estate."
      />

      <section className="page-intro">
        <div className="wrap">
          <p className="section-kicker">Governance &amp; Trust</p>
          <h1>Privacy Policy.</h1>
          <p>How information entered on the {ESTATE_NAME} web application is handled.</p>
        </div>
      </section>

      <section>
        <div className="wrap" style={{ maxWidth: '72ch', marginInline: 'auto' }}>
          <p className="section-kicker">Enquiry Handling</p>
          <h2>Local client-side processing</h2>
          <p className="lede">
            This website is designed without advertising trackers, third-party analytics profiles, or silent backend lead databases.
          </p>
          <p>
            When you complete the enquiry form on the Contact page, your browser validates your details locally and generates an official letterhead enquiry brief. From that page you may download a Microsoft Word (.doc) file or launch a pre-filled WhatsApp message to review and send manually. No information is uploaded or stored on any intermediate web server.
          </p>

          <h2 style={{ marginTop: '2.5rem' }}>Sensitive information</h2>
          <p>
            Never share payment card details, account PINs, or confidential identity documents through online enquiry forms. Formal plot offers, receipts, and identity verification are conducted strictly through official project offices in Abuja or Lagos.
          </p>

          <h2 style={{ marginTop: '2.5rem' }}>Direct enquiries</h2>
          <p>
            Questions regarding official records or allocations may be directed by phone to our Abuja office at <a href="tel:+2349092777711">+234 909 2777 711</a> or our Lagos office at <a href="tel:+2349092777778">+234 909 2777 778</a>.
          </p>

          <div className="button-row">
            <Link className="button" to="/contact">Return to Contact <span aria-hidden="true">↗</span></Link>
            <Link className="button button-quiet" to="/">Back to Overview</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
