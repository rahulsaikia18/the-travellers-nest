import { ArrowUpRight } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { NAV_LINKS, SITE_INFO, WHATSAPP_URL } from '../data/siteConfig';

export default function Footer({ onNavigate }) {
  const year = new Date().getFullYear();

  const handleNav = (e, href) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate(href);
    } else {
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-forest text-ivory pt-20 pb-10 border-t border-ivory/10">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-ivory/15">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-5">
            <div className="flex items-center gap-3">
              <BrandMark className="w-9 h-9" strokeColor="#F5F1E8" accentColor="#C07358" />
              <div>
                <p className="font-serif text-2xl tracking-wide">{SITE_INFO.name}</p>
                <p className="text-[10px] uppercase tracking-[0.24em] text-ivory/65">
                  Luxury Homestay · Assam
                </p>
              </div>
            </div>
            <p className="text-sm text-ivory/75 max-w-sm leading-relaxed font-light">
              A quiet boutique homestay and nature retreat in Dhakuakhana, Gandhi Gaon, Lakhimpur,
              Assam — crafted for peaceful stays and warm hospitality.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3 space-y-4">
            <p className="text-xs uppercase tracking-[0.22em] text-terracotta-light font-medium">
              Explore
            </p>
            <ul className="space-y-2.5 text-sm text-ivory/80">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNav(e, link.href)}
                    className="editorial-link hover:text-ivory transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link text-beige hover:text-ivory transition-colors"
                >
                  WhatsApp Enquiry
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Address */}
          <div className="md:col-span-4 space-y-4">
            <p className="text-xs uppercase tracking-[0.22em] text-terracotta-light font-medium">
              Contact & Location
            </p>
            <address className="not-italic text-sm text-ivory/80 space-y-1.5 leading-relaxed">
              <p>{SITE_INFO.name}</p>
              <p>{SITE_INFO.addressLine1}</p>
              <p>{SITE_INFO.addressLine2}</p>
            </address>

            <div className="pt-2 space-y-1.5 text-sm text-ivory/80">
              <p>
                <a href={SITE_INFO.phoneHref} className="hover:text-ivory transition-colors">
                  {SITE_INFO.phoneDisplay}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${SITE_INFO.email}`}
                  className="hover:text-ivory transition-colors break-all"
                >
                  {SITE_INFO.email}
                </a>
              </p>
              <p className="pt-1">
                <a
                  href={SITE_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-beige hover:text-ivory transition-colors"
                >
                  <span>Instagram {SITE_INFO.instagramHandle}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ivory/55">
          <p>© {year} {SITE_INFO.name}. All rights reserved.</p>
          <p>Dhakuakhana, Gandhi Gaon, Lakhimpur, Assam – 787055</p>
        </div>
      </div>
    </footer>
  );
}
