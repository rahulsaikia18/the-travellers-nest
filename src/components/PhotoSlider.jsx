import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Maximize2, Pause, Play } from 'lucide-react';
import EditorialImage from './EditorialImage';
import Lightbox from './Lightbox';
import { getPhotoById } from '../data/photos';

// Interleaved highlight reel across exterior, rooms, corners, and gate (never serial building images)
const SLIDER_PHOTOS = [
  getPhotoById('building-long-range'),
  getPhotoById('room-bed-1'),
  getPhotoById('entry'),
  getPhotoById('room-mirror'),
  getPhotoById('gate'),
  getPhotoById('room-table'),
  getPhotoById('building-2'),
  getPhotoById('room-bed-3-long'),
];

const AUTO_SLIDE_MS = 4500;

export default function PhotoSlider({ onNavigate }) {
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const touchStartX = useRef(null);

  const total = SLIDER_PHOTOS.length;
  const current = SLIDER_PHOTOS[index];
  const nextPhoto = SLIDER_PHOTOS[(index + 1) % total];

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % total);
  };

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || isPaused || isHovered || lightboxIndex !== null) return;

    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % total);
    }, AUTO_SLIDE_MS);

    return () => clearInterval(timer);
  }, [index, isPaused, isHovered, lightboxIndex, total]);

  const onTouchStart = (e) => {
    touchStartX.current = e.changedTouches[0].clientX;
  };

  const onTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(diff) > 45) {
      if (diff > 0) handlePrev();
      else handleNext();
    }
    touchStartX.current = null;
  };

  const progressPct = ((index + 1) / total) * 100;

  return (
    <section
      aria-label="Homestay photograph slider"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="py-20 sm:py-28 lg:py-36 bg-ivory-soft text-charcoal border-b border-charcoal/10 overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header Row with Prev / Forward / Pause Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-14">
          <div>
            <p className="text-xs uppercase tracking-[0.26em] text-terracotta font-medium mb-3">
              Curated Preview · {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </p>
            <h2 className="font-serif font-light text-3xl sm:text-5xl lg:text-6xl leading-[1.08] text-forest">
              Glimpses of <span className="italic">The Sanctuary</span>
            </h2>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              aria-label={isPaused ? 'Resume auto-slide' : 'Pause auto-slide'}
              className="w-11 h-12 border border-forest/20 text-forest/80 flex items-center justify-center hover:bg-forest/5 hover:text-forest transition-colors duration-300 cursor-pointer"
              title={isPaused ? 'Play slideshow' : 'Pause slideshow'}
            >
              {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous slide"
              className="w-12 h-12 border border-forest/25 text-forest flex items-center justify-center hover:bg-forest hover:text-ivory transition-colors duration-300 cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next slide"
              className="w-12 h-12 border border-forest/25 text-forest flex items-center justify-center hover:bg-forest hover:text-ivory transition-colors duration-300 cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
            <a
              href="/gallery"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/gallery');
              }}
              className="ml-1 hidden sm:inline-flex items-center gap-2 px-5 py-3.5 bg-forest text-ivory text-xs uppercase tracking-[0.18em] font-medium hover:bg-terracotta transition-colors duration-300"
            >
              <span>All 15 Photos</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Sliding Composition: Active Slide + Next-Up Preview */}
        <div
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end"
        >
          {/* Active Slide */}
          <div className="lg:col-span-8">
            <div className="relative overflow-hidden bg-beige/60 border border-forest/10">
              <div
                className="flex transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{ transform: `translateX(-${index * 100}%)` }}
              >
                {SLIDER_PHOTOS.map((photo, slideIdx) => (
                  <div
                    key={photo.id}
                    className="w-full shrink-0 relative aspect-[4/3] sm:aspect-[16/10] bg-forest/95"
                  >
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(slideIdx)}
                      className="w-full h-full relative group cursor-pointer block"
                      aria-label={`Expand photograph: ${photo.caption}`}
                    >
                      <EditorialImage
                        src={photo.src}
                        alt={photo.alt}
                        label={`${photo.number} · ${photo.caption}`}
                        loading={slideIdx <= 1 ? 'eager' : 'lazy'}
                        darkFallback
                        imgClassName={
                          photo.orientation === 'portrait'
                            ? 'object-contain bg-forest'
                            : 'object-cover'
                        }
                        className="w-full h-full"
                      />
                      <span className="absolute bottom-4 right-4 p-2.5 bg-ivory/90 text-forest opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <Maximize2 className="w-4 h-4" aria-hidden="true" />
                      </span>
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Caption & Progress Bar */}
            <div className="mt-4 space-y-3">
              <div className="flex items-center justify-between gap-4">
                <p className="font-serif italic text-xl sm:text-2xl text-forest">
                  {current.caption}
                </p>
                <span className="text-xs uppercase tracking-[0.2em] text-charcoal-muted shrink-0">
                  {current.category === 'rooms' ? 'Rooms & Interiors' : 'Exterior & Grounds'}
                </span>
              </div>
              <div className="w-full h-px bg-forest/15 relative overflow-hidden">
                <div
                  className="h-full bg-terracotta transition-all duration-700 ease-out"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
          </div>

          {/* Next-Up Editorial Peek Card */}
          <div className="hidden lg:block lg:col-span-4 space-y-4">
            <button
              type="button"
              onClick={handleNext}
              className="w-full text-left group cursor-pointer"
              aria-label={`Next: ${nextPhoto.caption}`}
            >
              <div className="border border-forest/15 p-2.5 bg-ivory">
                <EditorialImage
                  src={nextPhoto.src}
                  alt={nextPhoto.alt}
                  label={nextPhoto.caption}
                  imgClassName="transition-transform duration-700 group-hover:scale-[1.03]"
                  className="aspect-[3/4] w-full"
                />
              </div>
              <div className="mt-3 flex items-center justify-between text-xs uppercase tracking-[0.18em] text-charcoal-muted group-hover:text-terracotta transition-colors">
                <span>Next Frame →</span>
                <span>{nextPhoto.number}</span>
              </div>
            </button>
          </div>
        </div>

        {/* Dot / Bar Quick Selectors + Mobile Gallery Link */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2" role="tablist" aria-label="Slide pagination">
            {SLIDER_PHOTOS.map((photo, idx) => (
              <button
                key={photo.id}
                type="button"
                role="tab"
                aria-selected={idx === index}
                aria-label={`Go to slide ${idx + 1}: ${photo.caption}`}
                onClick={() => setIndex(idx)}
                className={`h-1.5 transition-all duration-300 cursor-pointer ${
                  idx === index ? 'w-8 bg-terracotta' : 'w-3 bg-forest/20 hover:bg-forest/45'
                }`}
              />
            ))}
          </div>

          <a
            href="/gallery"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/gallery');
            }}
            className="sm:hidden inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-medium text-forest border-b border-forest/40 pb-1"
          >
            <span>View All 15 Photos</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>

      {lightboxIndex !== null && (
        <Lightbox
          photos={SLIDER_PHOTOS}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onChange={setLightboxIndex}
        />
      )}
    </section>
  );
}
