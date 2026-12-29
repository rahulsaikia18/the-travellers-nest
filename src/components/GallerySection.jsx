import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Maximize2 } from 'lucide-react';
import EditorialImage from './EditorialImage';
import Lightbox from './Lightbox';
import { HOMESTAY_PHOTOS } from '../data/photos';

gsap.registerPlugin(ScrollTrigger);

const FILTERS = [
  { id: 'all', label: 'All Photographs (15)' },
  { id: 'exterior', label: 'Exterior & Grounds (7)' },
  { id: 'rooms', label: 'Rooms & Interiors (8)' },
];

export default function GallerySection() {
  const sectionRef = useRef(null);
  const [filter, setFilter] = useState('all');
  const [activeIndex, setActiveIndex] = useState(null);

  const visiblePhotos =
    filter === 'all'
      ? HOMESTAY_PHOTOS
      : HOMESTAY_PHOTOS.filter((p) => p.category === filter);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) return;

      gsap.from('.gallery-card', {
        y: 30,
        opacity: 0,
        duration: 0.75,
        stagger: { amount: 0.45, from: 'start' },
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.gallery-grid',
          start: 'top 85%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [filter]);

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="py-20 sm:py-28 lg:py-36 bg-ivory-soft text-charcoal"
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 lg:mb-16">
          <div>
            <p className="text-xs uppercase tracking-[0.26em] text-terracotta font-medium mb-4">
              Visual Journal · 15 Original Frames
            </p>
            <h2 className="font-serif font-light text-4xl sm:text-5xl lg:text-6xl leading-[1.08] text-forest">
              Inside <span className="italic">The Traveller’s Nest</span>
            </h2>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter gallery photographs">
            {FILTERS.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(f.id)}
                  className={`px-4 py-2.5 text-xs uppercase tracking-[0.16em] font-medium border transition-colors duration-300 cursor-pointer ${
                    active
                      ? 'bg-forest text-ivory border-forest'
                      : 'bg-transparent text-forest border-forest/20 hover:border-forest'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 15-Photo Editorial Grid respecting natural 3:4 portrait and 4:3 landscape ratios */}
        <div className="gallery-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {visiblePhotos.map((photo, index) => {
            const isLandscape = photo.orientation === 'landscape';
            const colClass = isLandscape ? 'lg:col-span-8' : 'lg:col-span-4';
            const aspectClass = isLandscape ? 'aspect-[4/3]' : 'aspect-[3/4]';

            return (
              <figure key={photo.id} className={`gallery-card group flex flex-col ${colClass}`}>
                <button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className={`relative w-full overflow-hidden text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta ${aspectClass}`}
                  aria-label={`Open photograph ${photo.number}: ${photo.caption}`}
                >
                  <EditorialImage
                    src={photo.src}
                    alt={photo.alt}
                    label={`${photo.number} · ${photo.caption}`}
                    imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    className="w-full h-full"
                  />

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
                    {photo.number} / 15
                  </span>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>

      {activeIndex !== null && (
        <Lightbox
          photos={visiblePhotos}
          currentIndex={activeIndex}
          onClose={() => setActiveIndex(null)}
          onChange={setActiveIndex}
        />
      )}
    </section>
  );
}
