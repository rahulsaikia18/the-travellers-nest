import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import EditorialImage from './EditorialImage';
import { TopographicContours } from './BrandMark';
import { getPhotoById } from '../data/photos';

gsap.registerPlugin(ScrollTrigger);

const EXPERIENCE_PILLARS = [
  {
    number: '01',
    title: 'A Peaceful Stay',
    description:
      'Step away from urban noise into a calm private accommodation where mornings begin with fresh air and quiet surroundings.',
  },
  {
    number: '02',
    title: 'Comfort & Relaxation',
    description:
      'Thoughtfully maintained spaces designed for restful sleep, unhurried afternoons, and genuine ease throughout your visit.',
  },
  {
    number: '03',
    title: 'Discovering the Surroundings',
    description:
      'Set in Gandhi Gaon, Dhakuakhana, the homestay places you amidst the scenic rural landscapes and gentle pace of Lakhimpur.',
  },
  {
    number: '04',
    title: 'Experiencing Assam',
    description:
      'Feel the warmth of authentic Assamese hospitality in a boutique setting that honours the culture and natural beauty of the region.',
  },
];

export default function ExperienceSection() {
  const sectionRef = useRef(null);
  const featurePhoto = getPhotoById('room-bed-1');
  const secondaryPhoto = getPhotoById('room-table');

  useEffect(() => {
    const ctx = gsap.context(() => {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) return;

      gsap.from('.exp-pillar', {
        y: 28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.exp-list',
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative py-24 sm:py-32 lg:py-40 bg-forest text-ivory overflow-hidden"
    >
      <TopographicContours className="absolute inset-0 w-full h-full text-ivory/40 pointer-events-none" />

      <div className="relative z-10 max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Editorial Heading + Dual Photo Stack */}
          <div className="lg:col-span-5 space-y-10">
            <div>
              <p className="text-xs uppercase tracking-[0.26em] text-terracotta-light font-medium mb-4">
                02 · The Experience
              </p>
              <h2 className="font-serif font-light text-4xl sm:text-5xl lg:text-6xl leading-[1.08]">
                Why Stay at{' '}
                <span className="italic text-beige">The Traveller’s Nest</span>
              </h2>
            </div>

            <div className="grid grid-cols-12 gap-4 items-end">
              <div className="col-span-8">
                <EditorialImage
                  src={featurePhoto.src}
                  alt={featurePhoto.alt}
                  label="06 · Private Comfort"
                  darkFallback
                  className="aspect-[3/4] w-full"
                />
              </div>
              <div className="col-span-4 pb-6">
                <EditorialImage
                  src={secondaryPhoto.src}
                  alt={secondaryPhoto.alt}
                  label="07 · Dusk Ambience"
                  darkFallback
                  className="aspect-[4/5] w-full border border-ivory/15"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Numbered Pillars */}
          <div className="lg:col-span-7 exp-list divide-y divide-ivory/15 border-t border-b border-ivory/15">
            {EXPERIENCE_PILLARS.map((item) => (
              <article
                key={item.number}
                className="exp-pillar py-8 sm:py-10 grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-6 items-baseline group"
              >
                <span className="sm:col-span-2 font-serif italic text-2xl text-terracotta-light">
                  {item.number}
                </span>
                <h3 className="sm:col-span-4 font-serif text-2xl sm:text-3xl font-normal text-ivory group-hover:text-beige transition-colors">
                  {item.title}
                </h3>
                <p className="sm:col-span-6 text-sm sm:text-base text-ivory/75 leading-relaxed font-light">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
