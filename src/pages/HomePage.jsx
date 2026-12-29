import { ArrowUpRight } from 'lucide-react';
import Hero from '../components/Hero';
import PhotoSlider from '../components/PhotoSlider';
import AboutSection from '../components/AboutSection';
import ExperienceSection from '../components/ExperienceSection';
import LocationSection from '../components/LocationSection';
import EnquirySection from '../components/EnquirySection';

export default function HomePage({ onNavigate }) {
  const scrollToSlider = () => {
    const el = document.getElementById('home-slider');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <Hero onExplore={scrollToSlider} />

      <div id="home-slider">
        <PhotoSlider onNavigate={onNavigate} />
      </div>

      <AboutSection />

      {/* Editorial Bridge to Dedicated Pages */}
      <div className="bg-ivory pb-16 sm:pb-24">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-wrap items-center justify-between gap-4">
          <p className="font-serif italic text-xl text-forest">
            Want to read more about our sanctuary in Gandhi Gaon?
          </p>
          <a
            href="/about"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/about');
            }}
            className="inline-flex items-center gap-2 border border-forest text-forest px-6 py-3 text-xs uppercase tracking-[0.18em] font-medium hover:bg-forest hover:text-ivory transition-colors"
          >
            <span>Read Our Story</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>

      <ExperienceSection />
      <LocationSection />
      <EnquirySection />
    </>
  );
}
