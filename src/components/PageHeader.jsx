import { TopographicContours } from './BrandMark';

export default function PageHeader({ eyebrow, title, italicWord, subtitle, onNavigate }) {
  return (
    <section className="relative bg-forest text-ivory pt-36 pb-20 sm:pt-44 sm:pb-24 overflow-hidden">
      <TopographicContours className="absolute inset-0 w-full h-full text-ivory/40 pointer-events-none" />

      <div className="relative z-10 max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-ivory/65 mb-6">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="hover:text-ivory transition-colors"
          >
            Home
          </a>
          <span>/</span>
          <span className="text-terracotta-light">{eyebrow}</span>
        </div>

        <h1 className="font-serif font-light text-4xl sm:text-6xl lg:text-7xl leading-[1.04] max-w-4xl">
          {title} {italicWord && <span className="italic text-beige">{italicWord}</span>}
        </h1>

        {subtitle && (
          <p className="mt-6 text-sm sm:text-base md:text-lg text-ivory/75 max-w-2xl leading-relaxed font-light">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
