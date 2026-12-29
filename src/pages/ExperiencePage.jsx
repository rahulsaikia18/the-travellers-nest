import PageHeader from '../components/PageHeader';
import ExperienceSection from '../components/ExperienceSection';
import EnquirySection from '../components/EnquirySection';
import EditorialImage from '../components/EditorialImage';
import { HOMESTAY_PHOTOS } from '../data/photos';

export default function ExperiencePage({ onNavigate }) {
  const roomPhotos = HOMESTAY_PHOTOS.filter((p) => p.category === 'rooms');

  return (
    <>
      <PageHeader
        eyebrow="Rooms & Experience"
        title="Unhurried Comfort &"
        italicWord="Private Spaces"
        subtitle="Explore the quiet rooms, thoughtful interior corners, and peaceful atmosphere that define a stay at The Traveller's Nest."
        onNavigate={onNavigate}
      />

      <ExperienceSection />

      {/* Dedicated Rooms & Interiors Showcase */}
      <section className="py-20 sm:py-28 bg-ivory text-charcoal">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl mb-12 sm:mb-16">
            <p className="text-xs uppercase tracking-[0.26em] text-terracotta font-medium mb-3">
              Inside the Homestay
            </p>
            <h2 className="font-serif font-light text-3xl sm:text-5xl text-forest leading-[1.1]">
              Rooms & <span className="italic">Interior Details</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {roomPhotos.map((photo) => (
              <figure key={photo.id} className="group flex flex-col">
                <EditorialImage
                  src={photo.src}
                  alt={photo.alt}
                  label={photo.caption}
                  imgClassName="transition-transform duration-700 group-hover:scale-[1.04]"
                  className="aspect-[3/4] w-full"
                />
                <figcaption className="mt-3 text-sm font-serif italic text-forest">
                  {photo.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <EnquirySection />
    </>
  );
}
