import PageHeader from '../components/PageHeader';
import AboutSection from '../components/AboutSection';
import EnquirySection from '../components/EnquirySection';
import EditorialImage from '../components/EditorialImage';
import { getPhotoById } from '../data/photos';

export default function AboutPage({ onNavigate }) {
  const gatePoster = getPhotoById('gate-poster');
  const entryPhoto = getPhotoById('entry');

  return (
    <>
      <PageHeader
        eyebrow="About"
        title="A Quiet Sanctuary in"
        italicWord="Dhakuakhana"
        subtitle="The Traveller's Nest is a luxury boutique homestay in Gandhi Gaon, Lakhimpur, Assam — created for travellers who value stillness, privacy, and genuine warmth."
        onNavigate={onNavigate}
      />

      <AboutSection />

      {/* Additional Story Band using exterior/entry photographs */}
      <section className="py-20 sm:py-28 bg-beige/40 text-charcoal border-t border-charcoal/10">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <p className="text-xs uppercase tracking-[0.26em] text-terracotta font-medium">
              Sense of Place
            </p>
            <h2 className="font-serif font-light text-3xl sm:text-5xl text-forest leading-[1.1]">
              Rooted in <span className="italic">Upper Assam</span>
            </h2>
            <p className="text-sm sm:text-base text-charcoal-muted leading-relaxed">
              Every stay at The Traveller’s Nest begins with a personal welcome at our gate in
              Gandhi Gaon. Away from commercial hotels, our homestay offers a calm, private setting
              where you can rest at your own pace and experience the authentic rhythm of
              Dhakuakhana.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 gap-5 sm:gap-8">
            <div className="space-y-2">
              <EditorialImage
                src={entryPhoto.src}
                alt={entryPhoto.alt}
                label={entryPhoto.caption}
                className="aspect-[3/4] w-full"
              />
              <p className="text-xs uppercase tracking-[0.16em] text-charcoal-muted">
                {entryPhoto.caption}
              </p>
            </div>
            <div className="space-y-2 sm:mt-10">
              <EditorialImage
                src={gatePoster.src}
                alt={gatePoster.alt}
                label={gatePoster.caption}
                className="aspect-[3/4] w-full"
              />
              <p className="text-xs uppercase tracking-[0.16em] text-charcoal-muted">
                {gatePoster.caption}
              </p>
            </div>
          </div>
        </div>
      </section>

      <EnquirySection />
    </>
  );
}
