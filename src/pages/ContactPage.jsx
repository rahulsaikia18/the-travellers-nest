import { Mail, MapPin, Phone, Instagram, ArrowUpRight } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import EnquirySection from '../components/EnquirySection';
import FaqSection from '../components/FaqSection';
import { GOOGLE_MAPS_URL, SITE_INFO } from '../data/siteConfig';

export default function ContactPage({ onNavigate }) {
  return (
    <>
      <PageHeader
        eyebrow="Enquire & Contact"
        title="Begin Your"
        italicWord="Stay Enquiry"
        subtitle="We handle all room availability, pricing, and stay enquiries personally via WhatsApp, phone, or email."
        onNavigate={onNavigate}
      />

      <EnquirySection />

      {/* Direct Contact Details Band */}
      <section className="py-16 sm:py-24 bg-ivory text-charcoal border-t border-charcoal/10">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="p-6 border border-forest/15 bg-ivory-soft space-y-3">
            <Phone className="w-5 h-5 text-terracotta" aria-hidden="true" />
            <p className="text-xs uppercase tracking-[0.2em] text-charcoal-muted">Phone & WhatsApp</p>
            <a
              href={SITE_INFO.phoneHref}
              className="block font-serif text-2xl text-forest hover:text-terracotta transition-colors"
            >
              {SITE_INFO.phoneDisplay}
            </a>
          </div>

          <div className="p-6 border border-forest/15 bg-ivory-soft space-y-3">
            <Mail className="w-5 h-5 text-terracotta" aria-hidden="true" />
            <p className="text-xs uppercase tracking-[0.2em] text-charcoal-muted">Email</p>
            <a
              href={`mailto:${SITE_INFO.email}`}
              className="block font-serif text-xl text-forest hover:text-terracotta transition-colors break-all"
            >
              {SITE_INFO.email}
            </a>
          </div>

          <div className="p-6 border border-forest/15 bg-ivory-soft space-y-3">
            <Instagram className="w-5 h-5 text-terracotta" aria-hidden="true" />
            <p className="text-xs uppercase tracking-[0.2em] text-charcoal-muted">Instagram</p>
            <a
              href={SITE_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-serif text-2xl text-forest hover:text-terracotta transition-colors"
            >
              <span>{SITE_INFO.instagramHandle}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="p-6 border border-forest/15 bg-ivory-soft space-y-3">
            <MapPin className="w-5 h-5 text-terracotta" aria-hidden="true" />
            <p className="text-xs uppercase tracking-[0.2em] text-charcoal-muted">Address</p>
            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="block font-serif text-xl text-forest hover:text-terracotta transition-colors"
            >
              {SITE_INFO.addressLine1}, {SITE_INFO.addressLine2}
            </a>
          </div>
        </div>
      </section>

      <FaqSection />
    </>
  );
}
