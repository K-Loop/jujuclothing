import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import HeroSlider from '../components/HeroSlider';
import CategoryShowcase from '../components/CategoryShowcase';
import Collections from '../components/Collections';
import BenefitsBar from '../components/BenefitsBar';
import JerseyCustomizer from '../components/JerseyCustomizer';
import AboutSection from '../components/AboutSection';
import InstagramGallery from '../components/InstagramGallery';
import { getLenisInstance } from '../hooks/useLenis';

export default function Home() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const target = location.hash;
      const timer = setTimeout(() => {
        const lenis = getLenisInstance();
        if (lenis) {
          lenis.scrollTo(target, { offset: -76 });
        } else {
          document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' });
        }
      }, 120);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [location.hash]);

  return (
    <main>
      <HeroSlider />
      <CategoryShowcase />
      <Collections />
      <BenefitsBar />
      <JerseyCustomizer />
      <AboutSection />
      <InstagramGallery />
    </main>
  );
}
