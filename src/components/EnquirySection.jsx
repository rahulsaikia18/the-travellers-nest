import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { SITE_INFO, WHATSAPP_URL } from '../data/siteConfig';

export default function EnquirySection() {
  return (
    <section
      id="enquiry"
      className="relative py-24 sm:py-32 bg-ivory-soft text-charcoal border-t border-charcoal/10 overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="relative bg-beige/60 border border-forest/15 p-8 sm:p-14 lg:p-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-8 space-y-5">
            <p className="text-xs uppercase tracking-[0.26em] text-terracotta font-medium">
              06 · Direct Stay Enquiry
            </p>
            <h2 className="font-serif font-light text-4xl sm:text-5xl lg:text-6xl leading-[1.08] text-forest">
              Plan Your Stay in <span className="italic">Dhakuakhana</span>
            </h2>
            <p className="text-sm sm:text-base text-charcoal-muted max-w-2xl leading-relaxed">
              We welcome enquiries directly over WhatsApp so we can personally share current
              availability, room options, and pricing for your dates in Assam.
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-start lg:items-end justify-center gap-4">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-terracotta text-ivory px-8 py-4.5 text-xs uppercase tracking-[0.2em] font-medium hover:bg-forest transition-colors duration-300"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Enquire on WhatsApp</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <span className="text-xs text-charcoal-muted tracking-wide">
              Direct line: {SITE_INFO.phoneDisplay}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
