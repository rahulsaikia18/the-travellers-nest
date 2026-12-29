import PageHeader from '../components/PageHeader';
import LocationSection from '../components/LocationSection';
import FaqSection from '../components/FaqSection';
import EnquirySection from '../components/EnquirySection';

export default function LocationPage({ onNavigate }) {
  return (
    <>
      <PageHeader
        eyebrow="Location"
        title="Dhakuakhana,"
        italicWord="Lakhimpur, Assam"
        subtitle="Located in Gandhi Gaon, Dhakuakhana (787055) — a serene private homestay setting in Upper Assam."
        onNavigate={onNavigate}
      />

      <LocationSection />
      <FaqSection />
      <EnquirySection />
    </>
  );
}
