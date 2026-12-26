import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Search, User, ShoppingCart, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useShop } from '../context/shopStore';
import { getLenisInstance } from '../hooks/useLenis';
import { EASE_EDITORIAL, SPRING_SNAPPY } from '../motion/variants';

const NAV_ITEMS = [
  { label: 'Home', to: '/', type: 'route' },
  { label: 'T-Shirts', to: '/shop?category=t-shirts', type: 'category', slug: 't-shirts' },
  { label: 'Jerseys', to: '/shop?category=jerseys', type: 'category', slug: 'jerseys' },
  { label: 'Embroidery', to: '/shop?category=embroidery', type: 'category', slug: 'embroidery' },
  { label: 'Customise', to: '#customise', type: 'section' },
  { label: 'About', to: '#about', type: 'section' },
  { label: 'Contact', to: '#footer', type: 'section' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const {
    cartCount,
    setIsCartOpen,
    setIsSearchOpen,
    setIsAccountOpen,
    isMobileMenuOpen,
    setIsMobileMenuOpen,
  } = useShop();

  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isNavItemActive = (item) => {
    if (item.type === 'route') {
      return location.pathname === '/' && !location.hash;
    }
    if (item.type === 'category') {
      const params = new URLSearchParams(location.search);
      return location.pathname === '/shop' && params.get('category') === item.slug;
    }
    return false;
  };

  const handleNavClick = (item) => {
    setIsMobileMenuOpen(false);

    if (item.type === 'section') {
      if (location.pathname !== '/') {
        navigate(`/${item.to}`);
        return;
      }
      const lenis = getLenisInstance();
      if (lenis) {
        lenis.scrollTo(item.to, { offset: -76 });
      } else {
        const el = document.querySelector(item.to);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }

    if (item.to === '/' && location.pathname === '/') {
      const lenis = getLenisInstance();
      if (lenis) {
        lenis.scrollTo(0);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    navigate(item.to);
  };

  return (
    <motion.header
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: EASE_EDITORIAL }}
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-[0_8px_28px_rgba(0,0,0,0.14)] border-b border-neutral-200/80'
          : 'bg-white border-b border-neutral-200'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-18 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link
          to="/"
          onClick={() => handleNavClick(NAV_ITEMS[0])}
          className="flex items-center gap-3 group shrink-0"
        >
          <motion.div
            whileHover={{ scale: 1.06, rotate: -3 }}
            transition={SPRING_SNAPPY}
            className="w-11 h-11 rounded-full overflow-hidden ring-2 ring-[#101113]/15 group-hover:ring-[#FFD629] transition-colors bg-[#101113]"
          >
            <img
              src="/assets/logo.jpg"
              alt="Juujee Outlets logo"
              className="w-full h-full object-cover"
            />
          </motion.div>
          <div>
            <div className="text-[19px] sm:text-[21px] font-extrabold tracking-tight text-[#101113] leading-none">
              Juujee Outlets
            </div>
            <p className="text-[11px] font-medium text-neutral-500 mt-1 tracking-wide">
              Fashion • Custom • You
            </p>
          </div>
        </Link>

        {/* Center Desktop Navigation */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const active = isNavItemActive(item);
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNavClick(item)}
                className={`relative py-1.5 text-[15px] font-semibold transition-colors cursor-pointer ${
                  active ? 'text-[#1769E8]' : 'text-[#101113]/85 hover:text-[#1769E8]'
                }`}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={SPRING_SNAPPY}
                    className="absolute left-0 right-0 -bottom-0.5 h-0.5 bg-[#1769E8] rounded-full"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-1.5 sm:gap-3">
          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            type="button"
            onClick={() => setIsSearchOpen(true)}
            aria-label="Search products"
            className="p-2 rounded-full text-[#101113] hover:bg-neutral-100 transition-colors cursor-pointer"
          >
            <Search className="w-5 h-5" />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            type="button"
            onClick={() => setIsAccountOpen(true)}
            aria-label="Account and Order Tracking"
            className="p-2 rounded-full text-[#101113] hover:bg-neutral-100 transition-colors cursor-pointer"
          >
            <User className="w-5 h-5" />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            type="button"
            onClick={() => setIsCartOpen(true)}
            aria-label="Shopping cart"
            className="relative p-2 rounded-full text-[#101113] hover:bg-neutral-100 transition-colors cursor-pointer"
          >
            <ShoppingCart className="w-5 h-5" />
            <motion.span
              key={cartCount}
              initial={{ scale: 0.6 }}
              animate={{ scale: 1 }}
              transition={SPRING_SNAPPY}
              className="absolute -top-0.5 -right-0.5 min-w-[19px] h-[19px] px-1 rounded-full bg-[#1769E8] text-white text-[11px] font-bold flex items-center justify-center shadow-sm"
            >
              {cartCount}
            </motion.span>
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.9 }}
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            className="lg:hidden p-2 rounded-full text-[#101113] hover:bg-neutral-100 transition-colors cursor-pointer ml-0.5"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </motion.button>
        </div>
      </div>

      {/* Animated Mobile Navigation Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
            className="lg:hidden overflow-hidden bg-white border-t border-neutral-200 shadow-xl"
          >
            <nav className="flex flex-col gap-1 px-4 py-4">
              {NAV_ITEMS.map((item) => {
                const active = isNavItemActive(item);
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => handleNavClick(item)}
                    className={`text-left px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#1769E8]/10 text-[#1769E8]'
                        : 'text-[#101113] hover:bg-neutral-100'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
              <Link
                to="/shop"
                onClick={() => setIsMobileMenuOpen(false)}
                className="mt-2 px-4 py-2.5 rounded-lg bg-[#101113] text-white text-center text-sm font-semibold"
              >
                Browse Full Catalog
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
