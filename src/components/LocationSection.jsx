import { ArrowUpRight, MapPin } from 'lucide-react';
import EditorialImage from './EditorialImage';
import { getPhotoById } from '../data/photos';
import { GOOGLE_MAPS_URL, SITE_INFO, WHATSAPP_URL } from '../data/siteConfig';

export default function LocationSection() {
  const locationPhoto = getPhotoById('gate'); // homestay gate.jpg (4:3 landscape)

  return (
    <section
      id="location"
      className="py-24 sm:py-32 lg:py-40 bg-beige/45 text-charcoal border-t border-b border-charcoal/10"
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Assam River-Contour Visual + Photograph */}
          <div className="lg:col-span-6 relative">
            <div className="relative p-3 sm:p-4 bg-ivory border border-forest/15">
              <EditorialImage
                src={locationPhoto.src}
                alt={locationPhoto.alt}
                label="06 · Arrival Gate"
                className="aspect-[4/3] w-full"
              />
              {/* Editorial Location Stamp */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs uppercase tracking-[0.2em] text-forest">
                <span>Dhakuakhana · Lakhimpur</span>
                <span className="text-terracotta">Assam 787055</span>
              </div>
            </div>
          </div>

          {/* Right: Address, Local SEO Story & Directions */}
          <div className="lg:col-span-6 space-y-7">
            <div>
              <p className="text-xs uppercase tracking-[0.26em] text-terracotta font-medium mb-4">
                04 · Location & Arrival
              </p>
              <h2 className="font-serif font-light text-4xl sm:text-5xl lg:text-6xl leading-[1.08] text-forest">
                Finding Your Way to <span className="italic">Dhakuakhana</span>
              </h2>
            </div>

            <p className="text-sm sm:text-base text-charcoal-muted leading-relaxed">
              Situated in Gandhi Gaon, Dhakuakhana, in the Lakhimpur district of Assam, The
              Traveller’s Nest offers a serene private homestay away from the rush of major
              highways while remaining accessible to travellers exploring Upper Assam.
            </p>

            {/* Verified Address Block */}
            <address className="not-italic border-l-2 border-terracotta pl-5 py-1 space-y-1 text-forest">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-terracotta font-medium mb-2">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Homestay Address</span>
              </div>
              <p className="font-serif text-2xl sm:text-3xl font-normal">{SITE_INFO.name}</p>
              <p className="text-sm sm:text-base text-charcoal">{SITE_INFO.addressLine1}</p>
              <p className="text-sm sm:text-base text-charcoal">{SITE_INFO.addressLine2}</p>
            </address>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-forest text-ivory px-7 py-4 text-xs uppercase tracking-[0.2em] font-medium hover:bg-terracotta transition-colors duration-300"
              >
                <span>Get Directions</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-medium text-forest border-b border-forest/40 pb-1.5 hover:text-terracotta hover:border-terracotta transition-colors"
              >
                <span>Ask for Route Guidance on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
