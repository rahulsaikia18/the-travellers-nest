import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Maximize2 } from 'lucide-react';
import EditorialImage from './EditorialImage';
import Lightbox from './Lightbox';
import { HOMESTAY_PHOTOS } from '../data/photos';

gsap.registerPlugin(ScrollTrigger);

/**
 * Editorial grid placement for all 13 photographs so each frame has
 * an intentional scale and aspect ratio rather than 13 identical cards.
 */
const GALLERY_SPANS = [
  'md:col-span-7 aspect-[16/10]', // 01
  'md:col-span-5 aspect-[4/5]',   // 02
  'md:col-span-4 aspect-[3/4]',   // 03
  'md:col-span-4 aspect-square',  // 04
  'md:col-span-4 aspect-[4/3]',   // 05
  'md:col-span-6 aspect-[16/11]', // 06
  'md:col-span-6 aspect-[16/11]', // 07
  'md:col-span-8 aspect-[16/9]',  // 08
  'md:col-span-4 aspect-[3/4]',   // 09
  'md:col-span-5 aspect-[4/5]',   // 10
  'md:col-span-7 aspect-[16/10]', // 11
  'md:col-span-5 aspect-square',  // 12
  'md:col-span-7 aspect-[16/10]', // 13
];

export default function GallerySection() {
  const sectionRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) return;

      gsap.from('.gallery-card', {
        y: 36,
        opacity: 0,
        duration: 0.85,
        stagger: { amount: 0.6, from: 'start' },
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.gallery-grid',
          start: 'top 82%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="py-24 sm:py-32 lg:py-40 bg-ivory-soft text-charcoal"
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 lg:mb-20">
          <div>
            <p className="text-xs uppercase tracking-[0.26em] text-terracotta font-medium mb-4">
              03 · Visual Journal
            </p>
            <h2 className="font-serif font-light text-4xl sm:text-5xl lg:text-6xl leading-[1.08] text-forest">
              Inside <span className="italic">The Traveller’s Nest</span>
            </h2>
          </div>

          <p className="text-sm sm:text-base text-charcoal-muted max-w-md leading-relaxed">
            Thirteen glimpses of our homestay in Dhakuakhana — quiet interiors, natural light, and
            the serene atmosphere of Gandhi Gaon, Lakhimpur. Click any frame to view full-screen.
          </p>
        </div>

        {/* 13-Photo Editorial Masonry Grid */}
        <div className="gallery-grid grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6 lg:gap-8 items-stretch">
          {HOMESTAY_PHOTOS.map((photo, index) => {
            const spanClass = GALLERY_SPANS[index] || 'md:col-span-6 aspect-[4/3]';
            return (
              <figure
                key={photo.id}
                className={`gallery-card group relative flex flex-col ${spanClass.split(' ')[0]}`}
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className={`relative w-full overflow-hidden text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta ${spanClass
                    .split(' ')
                    .slice(1)
                    .join(' ')}`}
                  aria-label={`Open photograph ${photo.number}: ${photo.caption}`}
                >
                  <EditorialImage
                    src={photo.src}
                    alt={photo.alt}
                    label={`${photo.number} · ${photo.caption}`}
                    imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    className="w-full h-full"
                  />

                  {/* Subtle hover overlay */}
                  <div className="absolute inset-0 bg-forest/0 group-hover:bg-forest/25 transition-colors duration-500 flex items-end justify-between p-4 sm:p-5 opacity-0 group-hover:opacity-100">
                    <span className="text-xs uppercase tracking-[0.2em] text-ivory bg-forest/80 px-3 py-1.5 backdrop-blur-xs">
                      View {photo.number}
                    </span>
                    <span className="p-2 bg-ivory text-forest">
                      <Maximize2 className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </div>
                </button>

                <figcaption className="mt-2.5 flex items-center justify-between text-xs text-charcoal-muted">
                  <span className="font-serif italic text-sm text-forest">
                    {photo.caption}
                  </span>
                  <span className="tracking-[0.2em] uppercase text-[10px]">
                    {photo.number} / 13
                  </span>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>

      {/* Full-Screen Lightbox */}
      {activeIndex !== null && (
        <Lightbox
          photos={HOMESTAY_PHOTOS}
          currentIndex={activeIndex}
          onClose={() => setActiveIndex(null)}
          onChange={setActiveIndex}
        />
      )}
    </section>
  );
}
