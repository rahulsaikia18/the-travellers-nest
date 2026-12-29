import PageHeader from '../components/PageHeader';
import GallerySection from '../components/GallerySection';
import EnquirySection from '../components/EnquirySection';

export default function GalleryPage({ onNavigate }) {
  return (
    <>
      <PageHeader
        eyebrow="Gallery"
        title="The Complete"
        italicWord="15-Photo Collection"
        subtitle="Every corner of The Traveller's Nest in Dhakuakhana — from our welcoming gate and grounds to our private bedrooms and interior details."
        onNavigate={onNavigate}
      />

      <GallerySection />
      <EnquirySection />
    </>
  );
}
