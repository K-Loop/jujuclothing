import { Truck, MapPin } from 'lucide-react';
import { FaInstagram, FaYoutube } from 'react-icons/fa';
import { useLocation, useNavigate } from 'react-router-dom';
import { getLenisInstance } from '../hooks/useLenis';

export default function AnnouncementBar() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLocationClick = () => {
    if (location.pathname !== '/') {
      navigate('/#about');
      return;
    }
    const lenis = getLenisInstance();
    if (lenis) {
      lenis.scrollTo('#about', { offset: -76 });
    } else {
      document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-[#101113] text-white border-b border-white/10 text-xs sm:text-[13px]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-9 flex items-center justify-between gap-2">
        <div className="hidden sm:flex items-center w-20" aria-hidden="true" />

        <div className="flex items-center justify-center gap-2 sm:gap-3 font-medium tracking-wide truncate mx-auto sm:mx-0">
          <Truck className="w-3.5 h-3.5 text-[#FFD629] shrink-0" />
          <span className="truncate">
            Pan India Shipping <span className="mx-1.5 text-white/40">|</span>{' '}
            <span className="text-white/90">Customised T-Shirts &amp; Embroidery</span>
          </span>
        </div>

        <div className="flex items-center gap-3 shrink-0 w-auto sm:w-20 justify-end">
          <a
            href="https://instagram.com/juujee_outlets"
            target="_blank"
            rel="noreferrer"
            aria-label="Juujee Outlets Instagram"
            className="text-white/80 hover:text-[#FFD629] transition-colors"
          >
            <FaInstagram className="w-3.5 h-3.5" />
          </a>
          <a
            href="https://youtube.com"
            target="_blank"
            rel="noreferrer"
            aria-label="Juujee Outlets YouTube"
            className="text-white/80 hover:text-[#FFD629] transition-colors"
          >
            <FaYoutube className="w-4 h-4" />
          </a>
          <button
            type="button"
            onClick={handleLocationClick}
            aria-label="Juujee Outlets Store Location"
            className="text-white/80 hover:text-[#FFD629] transition-colors cursor-pointer"
          >
            <MapPin className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
