import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export default function ScrollToTop({ onScrollTop }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <button
      type="button"
      onClick={onScrollTop}
      aria-label="Scroll back to top"
      className={`fixed bottom-6 right-5 sm:bottom-8 sm:right-8 z-40 w-12 h-12 bg-forest text-ivory border border-ivory/25 shadow-[0_10px_25px_rgba(22,38,30,0.22)] flex items-center justify-center hover:bg-terracotta hover:border-terracotta transition-all duration-300 cursor-pointer ${
        visible
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
    >
      <ArrowUp className="w-4 h-4" aria-hidden="true" />
    </button>
  );
}
