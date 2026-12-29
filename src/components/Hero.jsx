import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import EditorialImage from './EditorialImage';
import { TopographicContours } from './BrandMark';
import { getPhotoById } from '../data/photos';
import { WHATSAPP_URL } from '../data/siteConfig';

gsap.registerPlugin(ScrollTrigger);

export default function Hero({ onExplore }) {
  const heroRef = useRef(null);
  const bgRef = useRef(null);
  const insetRef = useRef(null);

  const heroPhoto = getPhotoById('building-long-range');
  const insetPhoto = getPhotoById('entry');

  useEffect(() => {
    const ctx = gsap.context(() => {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (prefersReduced) {
        gsap.set('.hero-stagger', { opacity: 1, y: 0 });
        gsap.set('.hero-bg-wrap', { clipPath: 'inset(0% 0% 0% 0%)', scale: 1 });
        return;
      }

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        '.hero-bg-wrap',
        { clipPath: 'inset(6% 4% 6% 4%)', scale: 1.08 },
        { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, duration: 1.35, ease: 'power3.inOut' }
      )
        .fromTo(
          '.hero-stagger',
          { y: 34, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9, stagger: 0.1 },
          '-=0.75'
        )
        .fromTo(
          '.hero-inset',
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 1.0 },
          '-=0.7'
        );

      // Subtle scroll parallax on background and inset frame
      if (bgRef.current) {
        gsap.to(bgRef.current, {
          yPercent: 14,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      if (insetRef.current) {
        gsap.to(insetRef.current, {
          y: -48,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-[100svh] w-full bg-forest text-ivory overflow-hidden flex flex-col justify-end pt-28 pb-12 sm:pb-16 lg:pb-20"
    >
      {/* Full-viewport background photograph with clip reveal */}
      <div className="hero-bg-wrap absolute inset-0 overflow-hidden">
        <div ref={bgRef} className="w-full h-[115%] -top-[7%] relative">
          <EditorialImage
            src={heroPhoto.src}
            alt={heroPhoto.alt}
            label="01 · Sanctuary Exterior"
            loading="eager"
            fetchPriority="high"
            darkFallback
            className="w-full h-full"
          />
        </div>
        {/* Intentional directional scrim for text legibility without muddying the whole frame */}
        <div
          className="absolute inset-0 bg-gradient-to-tr from-forest/90 via-forest/45 to-forest/30"
          aria-hidden="true"
        />
      </div>

      {/* Subtle Assam river-contour linework */}
      <TopographicContours className="absolute inset-0 w-full h-full text-ivory/50 pointer-events-none" />

      {/* Main Asymmetrical Editorial Content */}
      <div className="relative z-10 max-w-[1400px] w-full mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-end">
          {/* Left Editorial Typography Block */}
          <div className="lg:col-span-8 space-y-6 sm:space-y-7">
            <div className="hero-stagger inline-flex items-center gap-3">
              <span className="w-8 h-px bg-terracotta-light" aria-hidden="true" />
              <p className="text-[11px] sm:text-xs uppercase tracking-[0.26em] text-ivory/85 font-medium">
                Dhakuakhana · Gandhi Gaon · Lakhimpur, Assam
              </p>
            </div>

            <h1 className="hero-stagger font-serif font-light text-4xl sm:text-6xl md:text-7xl xl:text-[5.25rem] leading-[1.02] tracking-[-0.015em] text-ivory max-w-4xl">
              Where the Plains of{' '}
              <span className="italic font-normal text-beige">Assam</span>{' '}
              Breathe Slow.
            </h1>

            <p className="hero-stagger text-sm sm:text-base md:text-lg text-ivory/80 max-w-xl leading-relaxed font-light">
              A quiet luxury homestay and private nature retreat in Dhakuakhana.
              Thoughtful comfort, unhurried mornings, and the timeless warmth of Assamese hospitality.
            </p>

            <div className="hero-stagger flex flex-wrap items-center gap-4 pt-2">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-terracotta text-ivory px-7 py-4 text-xs uppercase tracking-[0.2em] font-medium hover:bg-terracotta-light transition-colors duration-300"
              >
                <span>Enquire on WhatsApp</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onExplore}
                className="inline-flex items-center gap-2.5 border border-ivory/35 text-ivory px-7 py-4 text-xs uppercase tracking-[0.2em] font-medium hover:bg-ivory hover:text-forest transition-colors duration-300 cursor-pointer"
              >
                <span>Explore the Stay</span>
                <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right Layered Inset Photograph (Asymmetrical Accent) */}
          <div className="hidden lg:block lg:col-span-4">
            <div ref={insetRef} className="hero-inset ml-auto max-w-[300px]">
              <div className="border border-ivory/25 p-2 bg-forest/35 backdrop-blur-xs">
                <EditorialImage
                  src={insetPhoto.src}
                  alt={insetPhoto.alt}
                  label="02 · Quiet Corners"
                  loading="eager"
                  darkFallback
                  className="aspect-[4/5] w-full"
                />
              </div>
              <div className="mt-3 flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-ivory/70">
                <span>02 / Sanctuary Detail</span>
                <span>787055</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Editorial Scroll Indicator */}
        <div className="hero-stagger mt-12 sm:mt-16 pt-6 border-t border-ivory/15 flex items-center justify-between text-[11px] uppercase tracking-[0.22em] text-ivory/65">
          <span>Boutique Homestay · Private Accommodation</span>
          <button
            type="button"
            onClick={onExplore}
            className="inline-flex items-center gap-2 hover:text-ivory transition-colors cursor-pointer"
            aria-label="Scroll to About section"
          >
            <span>Scroll to Discover</span>
            <span className="inline-block w-6 h-px bg-current" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
