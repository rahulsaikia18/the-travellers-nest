import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import EditorialImage from './EditorialImage';
import { RiverDivider } from './BrandMark';
import { getPhotoById } from '../data/photos';

gsap.registerPlugin(ScrollTrigger);

export default function AboutSection() {
  const sectionRef = useRef(null);

  const photoPrimary = getPhotoById('building-1');
  const photoSecondary = getPhotoById('room-mirror');
  const photoWide = getPhotoById('gate');

  useEffect(() => {
    const ctx = gsap.context(() => {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) return;

      gsap.from('.about-reveal', {
        y: 36,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });

      gsap.fromTo(
        '.about-photo-clip',
        { clipPath: 'inset(12% 0% 0% 0%)', opacity: 0.4 },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          opacity: 1,
          duration: 1.1,
          stagger: 0.18,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.about-collage',
            start: 'top 80%',
            once: true,
          },
        }
      );

      gsap.to('.about-parallax-slow', {
        y: -28,
        ease: 'none',
        scrollTrigger: {
          trigger: '.about-collage',
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-24 sm:py-32 lg:py-40 bg-ivory text-charcoal overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Top Editorial Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-16 lg:mb-24">
          <div className="lg:col-span-8">
            <p className="about-reveal text-xs uppercase tracking-[0.26em] text-terracotta font-medium mb-4">
              01 · The Sanctuary
            </p>
            <h2 className="about-reveal font-serif font-light text-4xl sm:text-5xl lg:text-6xl leading-[1.08] text-forest">
              A Peaceful Homestay Rooted in{' '}
              <span className="italic">Dhakuakhana’s</span> Quiet Rhythm.
            </h2>
          </div>

          <div className="lg:col-span-4 lg:pb-2">
            <p className="about-reveal text-sm sm:text-base text-charcoal-muted leading-relaxed">
              Tucked away in Gandhi Gaon, Lakhimpur, The Traveller’s Nest is a boutique homestay
              for travellers seeking stillness, privacy, and an authentic connection to Assam.
            </p>
          </div>
        </div>

        {/* Asymmetrical 3-Photo Collage + Editorial Storytelling */}
        <div className="about-collage grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Tall Portrait */}
          <div className="lg:col-span-5">
            <div className="about-photo-clip">
              <EditorialImage
                src={photoPrimary.src}
                alt={photoPrimary.alt}
                label="03 · Living Space"
                className="aspect-[3/4] w-full"
              />
            </div>
            <p className="mt-3 text-xs uppercase tracking-[0.18em] text-charcoal-muted">
              03 — {photoPrimary.caption}
            </p>
          </div>

          {/* Right Overlapping Composition */}
          <div className="lg:col-span-7 flex flex-col gap-10 lg:pl-6">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-8 items-center">
              <div className="sm:col-span-6 about-parallax-slow">
                <div className="about-photo-clip">
                  <EditorialImage
                    src={photoSecondary.src}
                    alt={photoSecondary.alt}
                    label="04 · Natural Light"
                    className="aspect-[3/4] w-full"
                  />
                </div>
                <p className="mt-3 text-xs uppercase tracking-[0.18em] text-charcoal-muted">
                  04 — {photoSecondary.caption}
                </p>
              </div>

              <div className="sm:col-span-6 space-y-5 about-reveal">
                <h3 className="font-serif text-2xl sm:text-3xl text-forest font-normal leading-snug">
                  Hospitality that feels personal, unhurried, and deeply grounded.
                </h3>
                <p className="text-sm sm:text-base text-charcoal-muted leading-relaxed">
                  Away from crowded city hotels, life in Dhakuakhana moves to the gentle pace of
                  open skies, lush greenery, and serene village mornings. Whether you are visiting
                  Lakhimpur for quiet rest or to explore Upper Assam, our doors open to a calm,
                  welcoming stay.
                </p>
                <div className="pt-2">
                  <span className="inline-block text-xs uppercase tracking-[0.2em] text-forest border-b border-forest/30 pb-1">
                    Gandhi Gaon · Lakhimpur · Assam 787055
                  </span>
                </div>
              </div>
            </div>

            {/* Wide Landscape Frame */}
            <div className="about-photo-clip lg:mt-4">
              <EditorialImage
                src={photoWide.src}
                alt={photoWide.alt}
                label="05 · Surrounded by Green"
                className="aspect-[16/10] w-full"
              />
              <p className="mt-3 text-xs uppercase tracking-[0.18em] text-charcoal-muted">
                05 — {photoWide.caption}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-20 sm:mt-28">
          <RiverDivider className="w-full h-8 text-forest/20" />
        </div>
      </div>
    </section>
  );
}
