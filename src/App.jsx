import { Navigate, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ResidencesPage from './pages/ResidencesPage';
import CommunityPage from './pages/CommunityPage';
import VisionPage from './pages/VisionPage';
import PartnersPage from './pages/PartnersPage';
import ProfilePage from './pages/ProfilePage';
import ContactPage from './pages/ContactPage';
import EnquiryDocumentPage from './pages/EnquiryDocumentPage';
import PrivacyPage from './pages/PrivacyPage';

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Navbar />
      <main id="main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/index.html" element={<Navigate to="/" replace />} />
          <Route path="/residences" element={<ResidencesPage />} />
          <Route path="/residences.html" element={<Navigate to="/residences" replace />} />
          <Route path="/community" element={<CommunityPage />} />
          <Route path="/services" element={<Navigate to="/community" replace />} />
          <Route path="/services.html" element={<Navigate to="/community" replace />} />
          <Route path="/vision" element={<VisionPage />} />
          <Route path="/about" element={<Navigate to="/vision" replace />} />
          <Route path="/about.html" element={<Navigate to="/vision" replace />} />
          <Route path="/partners" element={<PartnersPage />} />
          <Route path="/team" element={<Navigate to="/partners" replace />} />
          <Route path="/team.html" element={<Navigate to="/partners" replace />} />
          <Route path="/estate-profile" element={<ProfilePage />} />
          <Route path="/documentation" element={<Navigate to="/estate-profile" replace />} />
          <Route path="/documentation.html" element={<Navigate to="/estate-profile" replace />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/contact.html" element={<Navigate to="/contact" replace />} />
          <Route path="/enquiry-document" element={<EnquiryDocumentPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
