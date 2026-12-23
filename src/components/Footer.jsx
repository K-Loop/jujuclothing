import { Link, useLocation, useNavigate } from 'react-router-dom';
import { MapPin, Truck } from 'lucide-react';
import { FaInstagram, FaYoutube, FaWhatsapp } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { useShop } from '../context/shopStore';
import { getLenisInstance } from '../hooks/useLenis';
import {
  VIEWPORT_CONFIG,
  staggerContainer,
  fadeInUp,
  SPRING_SNAPPY,
} from '../motion/variants';

export default function Footer() {
  const { setIsAccountOpen } = useShop();
  const location = useLocation();
  const navigate = useNavigate();

  const handleAboutClick = () => {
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
    <footer id="footer" className="bg-[#101113] text-white border-t border-white/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-14">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          variants={staggerContainer(0.09, 0.04)}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.9fr_1fr_1.15fr] gap-8 lg:gap-0 lg:divide-x lg:divide-white/10"
        >
          {/* Column 1: Brand Identity */}
          <motion.div variants={fadeInUp} className="lg:pr-8 flex items-center gap-4">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden ring-2 ring-white/15 shrink-0 bg-[#1B1D20]">
              <img
                src="/assets/logo.jpg"
                alt="Juujee Outlets logo"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <div className="font-script text-2xl sm:text-3xl text-white leading-none">
                Juujee Outlets
              </div>
              <p className="text-xs sm:text-sm text-white/70 mt-2 tracking-wide">
                Fashion • Custom • You
              </p>
            </div>
          </motion.div>

          {/* Column 2: Quick Links */}
          <motion.div variants={fadeInUp} className="lg:px-8">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li>
                <Link to="/" className="hover:text-[#FFD629] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/shop?category=t-shirts" className="hover:text-[#FFD629] transition-colors">
                  T-Shirts
                </Link>
              </li>
              <li>
                <Link to="/shop?category=jerseys" className="hover:text-[#FFD629] transition-colors">
                  Jerseys
                </Link>
              </li>
              <li>
                <Link to="/shop?category=embroidery" className="hover:text-[#FFD629] transition-colors">
                  Embroidery
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={handleAboutClick}
                  className="hover:text-[#FFD629] transition-colors cursor-pointer"
                >
                  About Us
                </button>
              </li>
            </ul>
          </motion.div>

          {/* Column 3: Customer Support */}
          <motion.div variants={fadeInUp} className="lg:px-8">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Customer Support
            </h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li>
                <a
                  href="https://wa.me/916379618281?text=Hi%20Juujee%20Outlets%2C%20I%20would%20like%20to%20enquire%20about%20custom%20apparel."
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#FFD629] transition-colors"
                >
                  Contact Us
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/916379618281"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#FFD629] transition-colors"
                >
                  WhatsApp: 6379618281
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setIsAccountOpen(true)}
                  className="hover:text-[#FFD629] transition-colors cursor-pointer"
                >
                  Track Your Order
                </button>
              </li>
            </ul>
          </motion.div>

          {/* Column 4: Stay Connected */}
          <motion.div variants={fadeInUp} className="lg:pl-8">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Stay Connected
            </h3>
            <div className="flex items-center gap-3 mb-5">
              <motion.a
                whileHover={{ y: -3, scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                href="https://instagram.com/juujee_outlets"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-lg bg-[#1B1D20] border border-white/10 hover:border-[#FFD629] flex items-center justify-center text-white hover:text-[#FFD629] transition-colors"
              >
                <FaInstagram className="w-4 h-4" />
              </motion.a>
              <motion.a
                whileHover={{ y: -3, scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="w-9 h-9 rounded-lg bg-[#1B1D20] border border-white/10 hover:border-[#FFD629] flex items-center justify-center text-white hover:text-[#FFD629] transition-colors"
              >
                <FaYoutube className="w-4 h-4" />
              </motion.a>
              <motion.button
                whileHover={{ y: -3, scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                type="button"
                onClick={handleAboutClick}
                aria-label="Showroom Location"
                className="w-9 h-9 rounded-lg bg-[#1B1D20] border border-white/10 hover:border-[#FFD629] flex items-center justify-center text-white hover:text-[#FFD629] transition-colors cursor-pointer"
              >
                <MapPin className="w-4 h-4" />
              </motion.button>
            </div>

            <motion.a
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              transition={SPRING_SNAPPY}
              href="https://wa.me/916379618281?text=Hi%20Juujee%20Outlets%2C%20I%20want%20to%20customise%20a%20T-shirt%20or%20Jersey!"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 bg-white hover:bg-[#FFD629] text-[#101113] rounded-full px-5 py-2.5 transition-colors shadow-lg"
            >
              <span className="w-7 h-7 rounded-full bg-[#25D366] text-white flex items-center justify-center shrink-0">
                <FaWhatsapp className="w-4 h-4" />
              </span>
              <div className="text-left leading-tight">
                <div className="text-xs font-extrabold">Chat on WhatsApp</div>
                <div className="text-[11px] font-bold text-[#101113]/80">6379618281</div>
              </div>
            </motion.a>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/10 bg-[#0C0D0F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/65">
          <p>© 2026 Juujee Outlets. All Rights Reserved.</p>
          <div className="flex items-center gap-2 font-medium text-white/80">
            <Truck className="w-4 h-4 text-[#FFD629]" />
            <span>Pan India Shipping</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
