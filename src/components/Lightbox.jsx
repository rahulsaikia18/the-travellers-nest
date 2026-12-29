import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import EditorialImage from './EditorialImage';

export default function Lightbox({ photos, currentIndex, onClose, onChange }) {
  const touchStartX = useRef(null);
  const photo = photos[currentIndex];
  const total = photos.length;

  const handlePrev = () => {
    onChange((currentIndex - 1 + total) % total);
  };

  const handleNext = () => {
    onChange((currentIndex + 1) % total);
  };

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [currentIndex]);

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

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Photograph ${photo.number} of ${total}: ${photo.caption}`}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      className="fixed inset-0 z-50 bg-forest/96 backdrop-blur-md text-ivory flex flex-col justify-between p-4 sm:p-8"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-4">
        <div className="text-xs uppercase tracking-[0.22em] text-ivory/75">
          <span className="text-terracotta-light font-medium">{photo.number}</span> / {total}
          <span className="hidden sm:inline"> · The Traveller’s Nest, Dhakuakhana</span>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="p-2.5 border border-ivory/25 text-ivory hover:bg-ivory hover:text-forest transition-colors cursor-pointer"
          aria-label="Close gallery lightbox"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Main Image Frame */}
      <div className="relative flex-1 flex items-center justify-center my-4 min-h-0">
        <button
          type="button"
          onClick={handlePrev}
          className="hidden sm:flex items-center justify-center w-12 h-12 border border-ivory/25 text-ivory hover:bg-ivory hover:text-forest transition-colors mr-4 shrink-0 cursor-pointer"
          aria-label="Previous photograph"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <div className="relative w-full max-w-5xl h-full max-h-[75vh] flex items-center justify-center">
          <EditorialImage
            src={photo.src}
            alt={photo.alt}
            label={`${photo.number} · ${photo.caption}`}
            loading="eager"
            darkFallback
            imgClassName="object-contain"
            className="w-full h-full bg-transparent"
          />
        </div>

        <button
          type="button"
          onClick={handleNext}
          className="hidden sm:flex items-center justify-center w-12 h-12 border border-ivory/25 text-ivory hover:bg-ivory hover:text-forest transition-colors ml-4 shrink-0 cursor-pointer"
          aria-label="Next photograph"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Bottom Caption & Mobile Controls */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-ivory/15 pt-4">
        <p className="font-serif italic text-lg sm:text-xl text-beige text-center sm:text-left">
          {photo.caption}
        </p>

        <div className="flex sm:hidden items-center gap-3">
          <button
            type="button"
            onClick={handlePrev}
            className="inline-flex items-center gap-1.5 px-4 py-2 border border-ivory/25 text-xs uppercase tracking-[0.18em]"
            aria-label="Previous photograph"
          >
            <ChevronLeft className="w-4 h-4" /> Prev
          </button>
          <button
            type="button"
            onClick={handleNext}
            className="inline-flex items-center gap-1.5 px-4 py-2 border border-ivory/25 text-xs uppercase tracking-[0.18em]"
            aria-label="Next photograph"
          >
            Next <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
