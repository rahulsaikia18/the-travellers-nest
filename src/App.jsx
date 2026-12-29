import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ExperiencePage from './pages/ExperiencePage';
import GalleryPage from './pages/GalleryPage';
import LocationPage from './pages/LocationPage';
import ContactPage from './pages/ContactPage';

gsap.registerPlugin(ScrollTrigger);

const PAGE_META = {
  '/': {
    title: "The Traveller's Nest | Luxury Homestay in Dhakuakhana, Lakhimpur, Assam",
    description:
      "The Traveller's Nest is a luxury boutique homestay in Dhakuakhana, Gandhi Gaon, Lakhimpur, Assam 787055. Private accommodation surrounded by nature and warm Assamese hospitality.",
  },
  '/about': {
    title: "About | The Traveller's Nest — Boutique Homestay in Dhakuakhana, Assam",
    description:
      "Discover the story and serene setting of The Traveller's Nest, a peaceful private homestay in Gandhi Gaon, Dhakuakhana, Lakhimpur, Assam.",
  },
  '/experience': {
    title: "Rooms & Experience | The Traveller's Nest — Dhakuakhana, Lakhimpur, Assam",
    description:
      "Explore private rooms, calm interiors, and the peaceful hospitality experience at The Traveller's Nest homestay in Dhakuakhana, Assam.",
  },
  '/gallery': {
    title: "Gallery (15 Photos) | The Traveller's Nest — Dhakuakhana, Assam",
    description:
      "Browse 15 original photographs of The Traveller's Nest homestay in Dhakuakhana, Lakhimpur, Assam — exterior grounds, entrance, bedrooms, and interiors.",
  },
  '/location': {
    title: "Location & Directions | The Traveller's Nest — Dhakuakhana, Assam 787055",
    description:
      "Find directions to The Traveller's Nest at Dhakuakhana, Gandhi Gaon, Lakhimpur, Assam – 787055, India.",
  },
  '/contact': {
    title: "Enquire & Contact | The Traveller's Nest — Dhakuakhana, Assam",
    description:
      "Enquire about room availability, options, and pricing at The Traveller's Nest in Dhakuakhana, Lakhimpur, Assam via WhatsApp (+91 6003568182).",
  },
};

function normalizePath(pathname) {
  if (!pathname || pathname === '/') return '/';
  const cleaned = pathname.replace(/\/+$/, '');
  return PAGE_META[cleaned] ? cleaned : '/';
}

export default function App() {
  const [currentPath, setCurrentPath] = useState(() => normalizePath(window.location.pathname));
  const lenisRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const meta = PAGE_META[currentPath] || PAGE_META['/'];
    document.title = meta.title;

    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', meta.description);

    const canonicalEl = document.querySelector('link[rel="canonical"]');
    if (canonicalEl) {
      canonicalEl.setAttribute(
        'href',
        currentPath === '/' ? 'https://thetravellersnest.in/' : `https://thetravellersnest.in${currentPath}`
      );
    }

    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 80);
    return () => clearTimeout(timer);
  }, [currentPath]);

  const handleNavigate = (path) => {
    const next = normalizePath(path);
    if (next !== currentPath) {
      window.history.pushState({}, '', next);
      setCurrentPath(next);
    } else {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  const handleScrollTop = () => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const renderPage = () => {
    switch (currentPath) {
      case '/about':
        return <AboutPage onNavigate={handleNavigate} />;
      case '/experience':
        return <ExperiencePage onNavigate={handleNavigate} />;
      case '/gallery':
        return <GalleryPage onNavigate={handleNavigate} />;
      case '/location':
        return <LocationPage onNavigate={handleNavigate} />;
      case '/contact':
        return <ContactPage onNavigate={handleNavigate} />;
      case '/':
      default:
        return <HomePage onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="relative min-h-screen bg-ivory text-charcoal">
      <div className="grain-overlay" aria-hidden="true" />

      <Navbar currentPath={currentPath} onNavigate={handleNavigate} />

      <main key={currentPath}>{renderPage()}</main>

      <Footer onNavigate={handleNavigate} />
      <ScrollToTop onScrollTop={handleScrollTop} />
    </div>
  );
}
