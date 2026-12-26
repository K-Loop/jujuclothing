import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MotionConfig, AnimatePresence, motion } from 'framer-motion';
import { ShopProvider } from './context/ShopContext';
import { useShop } from './context/shopStore';
import { useLenis, getLenisInstance } from './hooks/useLenis';
import AnnouncementBar from './components/AnnouncementBar';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import SearchModal from './components/SearchModal';
import AccountModal from './components/AccountModal';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetails from './pages/ProductDetails';
import { SPRING_SNAPPY } from './motion/variants';

function AppShell() {
  useLenis();
  const { pathname, hash } = useLocation();
  const { toast } = useShop();

  useEffect(() => {
    if (!hash) {
      const lenis = getLenisInstance();
      if (lenis) {
        lenis.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo(0, 0);
      }
    }

    const rafId = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    return () => cancelAnimationFrame(rafId);
  }, [pathname, hash]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#101113] text-white">
        <AnnouncementBar />
        <Navbar />

        <div className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/product/:id" element={<ProductDetails />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </div>

        <Footer />

        <CartDrawer />
        <SearchModal />
        <AccountModal />

        <AnimatePresence>
          {toast && (
            <motion.div
              key={toast.id}
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: 24, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.95 }}
              transition={SPRING_SNAPPY}
              className="fixed bottom-5 right-5 z-50 bg-[#FFD629] text-[#101113] font-bold text-xs sm:text-sm px-4 py-2.5 rounded-full shadow-xl border border-black/10"
            >
              {toast.message}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ShopProvider>
        <AppShell />
      </ShopProvider>
    </BrowserRouter>
  );
}
