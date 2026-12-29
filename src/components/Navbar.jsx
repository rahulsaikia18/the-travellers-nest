import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { NAV_LINKS, SITE_INFO, WHATSAPP_URL } from '../data/siteConfig';

export default function Navbar({ activeSection, onNavigate }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuRef = useRef(null);
  const navRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuRef.current) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const links = menuRef.current.querySelectorAll('.mobile-nav-item');

    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
      if (prefersReduced) {
        gsap.set(menuRef.current, { autoAlpha: 1, y: 0 });
        gsap.set(links, { autoAlpha: 1, y: 0 });
      } else {
        gsap.fromTo(
          menuRef.current,
          { autoAlpha: 0, clipPath: 'inset(0 0 100% 0)' },
          { autoAlpha: 1, clipPath: 'inset(0 0 0% 0)', duration: 0.55, ease: 'power3.inOut' }
        );
        gsap.fromTo(
          links,
          { autoAlpha: 0, y: 24 },
          { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.06, delay: 0.2, ease: 'power3.out' }
        );
      }
    } else {
      document.body.style.overflow = '';
      if (prefersReduced) {
        gsap.set(menuRef.current, { autoAlpha: 0 });
      } else {
        gsap.to(menuRef.current, {
          autoAlpha: 0,
          duration: 0.35,
          ease: 'power2.inOut',
        });
      }
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    if (onNavigate) {
      onNavigate(href);
    } else {
      const target = document.querySelector(href);
      target?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        ref={navRef}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-ivory/92 backdrop-blur-md text-forest border-b border-forest/10 py-3.5 shadow-[0_8px_30px_rgba(22,38,30,0.06)]'
            : 'bg-gradient-to-b from-forest/65 via-forest/25 to-transparent text-ivory py-5 md:py-6'
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-4">
          {/* Brand Wordmark */}
          <a
            href="#hero"
            onClick={(e) => handleLinkClick(e, '#hero')}
            className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta rounded-sm"
            aria-label="The Traveller's Nest — Back to top"
          >
            <BrandMark
              className="w-8 h-8 transition-transform duration-500 group-hover:scale-105"
              strokeColor="currentColor"
              accentColor={isScrolled ? '#A85C42' : '#E4DDD0'}
            />
            <div className="flex flex-col leading-none">
              <span className="font-serif text-lg sm:text-xl tracking-wide font-medium">
                {SITE_INFO.name}
              </span>
              <span
                className={`text-[10px] uppercase tracking-[0.22em] mt-1 transition-colors duration-300 ${
                  isScrolled ? 'text-charcoal-muted' : 'text-ivory/75'
                }`}
              >
                Dhakuakhana · Assam
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="Primary navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                data-active={activeSection === link.id}
                className={`editorial-link text-xs uppercase tracking-[0.18em] font-medium transition-opacity duration-300 ${
                  activeSection === link.id ? 'opacity-100' : 'opacity-80 hover:opacity-100'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop Reserve CTA + Mobile Menu Trigger */}
          <div className="flex items-center gap-3">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`hidden sm:inline-flex items-center gap-2 px-5 py-2.5 text-xs uppercase tracking-[0.16em] font-medium transition-all duration-300 border ${
                isScrolled
                  ? 'bg-forest text-ivory border-forest hover:bg-terracotta hover:border-terracotta'
                  : 'bg-ivory/10 text-ivory border-ivory/40 hover:bg-ivory hover:text-forest backdrop-blur-xs'
              }`}
            >
              <span>Reserve Your Stay</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className={`lg:hidden p-2.5 border transition-colors duration-300 ${
                isScrolled
                  ? 'border-forest/20 text-forest hover:bg-forest/5'
                  : 'border-ivory/30 text-ivory hover:bg-ivory/10'
              }`}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Editorial Mobile Menu */}
      <div
        ref={menuRef}
        className="fixed inset-0 z-40 bg-forest text-ivory flex flex-col justify-between px-6 pt-28 pb-10 lg:hidden invisible opacity-0"
        aria-hidden={!mobileOpen}
      >
        <nav className="flex flex-col gap-5" aria-label="Mobile navigation">
          {NAV_LINKS.map((link, idx) => (
            <a
              key={link.id}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="mobile-nav-item group flex items-baseline gap-4 border-b border-ivory/10 pb-4"
            >
              <span className="font-serif italic text-sm text-terracotta-light">
                0{idx + 1}
              </span>
              <span className="font-serif text-3xl sm:text-4xl tracking-wide group-hover:translate-x-2 transition-transform duration-300">
                {link.label}
              </span>
            </a>
          ))}
        </nav>

        <div className="mobile-nav-item space-y-5 pt-6">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2.5 bg-terracotta text-ivory py-4 px-6 text-xs uppercase tracking-[0.2em] font-medium hover:bg-terracotta-light transition-colors"
          >
            <span>Reserve Your Stay on WhatsApp</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-ivory/70">
            <span>{SITE_INFO.addressLine1}, {SITE_INFO.addressLine2}</span>
            <a href={SITE_INFO.phoneHref} className="hover:text-ivory transition-colors">
              {SITE_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
