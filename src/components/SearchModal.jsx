import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, X, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { products } from '../data/products';
import { categories } from '../data/categories';
import { useShop } from '../context/shopStore';
import { EASE_EDITORIAL } from '../motion/variants';

export default function SearchModal() {
  const { isSearchOpen, setIsSearchOpen } = useShop();
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);
  const navigate = useNavigate();

  const closeSearch = () => {
    setQuery('');
    setIsSearchOpen(false);
  };

  useEffect(() => {
    if (!isSearchOpen) return undefined;
    const timer = setTimeout(() => inputRef.current?.focus(), 80);
    return () => clearTimeout(timer);
  }, [isSearchOpen]);

  const trimmed = query.trim().toLowerCase();
  const matches = trimmed
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(trimmed) ||
          p.categoryLabel.toLowerCase().includes(trimmed) ||
          p.description.toLowerCase().includes(trimmed)
      )
    : products.slice(0, 4);

  const handleSubmit = (e) => {
    e.preventDefault();
    const targetUrl = `/shop${trimmed ? `?q=${encodeURIComponent(query.trim())}` : ''}`;
    closeSearch();
    navigate(targetUrl);
  };

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-start justify-center pt-16 sm:pt-24 px-4"
          onClick={closeSearch}
        >
          <motion.div
            role="dialog"
            aria-label="Search Juujee Outlets"
            initial={{ opacity: 0, y: -20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.97 }}
            transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl bg-[#16181C] border border-white/15 rounded-2xl shadow-2xl overflow-hidden text-white"
          >
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-3 px-5 py-4 border-b border-white/10"
            >
              <Search className="w-5 h-5 text-[#FFD629] shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search T-shirts, Argentina jersey, oversized, embroidery..."
                className="w-full bg-transparent text-sm sm:text-base text-white placeholder:text-white/45 focus:outline-none"
              />
              <button
                type="button"
                onClick={closeSearch}
                aria-label="Close search"
                className="p-1.5 rounded-full hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </form>

            <div className="p-5 max-h-[65vh] overflow-y-auto space-y-5">
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <Link
                    key={cat.id}
                    to={`/shop?category=${cat.slug}`}
                    onClick={closeSearch}
                    className="px-3 py-1 rounded-full bg-[#1B1D20] border border-white/10 hover:border-[#FFD629] text-xs font-semibold text-white/85 hover:text-[#FFD629] transition-colors"
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-white/50 mb-3">
                  {trimmed ? `Results (${matches.length})` : 'Popular Items'}
                </p>
                {matches.length === 0 ? (
                  <p className="text-sm text-white/60 py-4">
                    No exact match for &ldquo;{query}&rdquo;. Try searching for Jersey, Oversized,
                    or Embroidery.
                  </p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {matches.slice(0, 6).map((item) => (
                      <Link
                        key={item.id}
                        to={`/product/${item.id}`}
                        onClick={closeSearch}
                        className="flex items-center gap-3 bg-[#1B1D20] hover:bg-[#22252A] border border-white/10 rounded-xl p-2.5 transition-colors"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-14 h-14 rounded-lg object-cover bg-[#F2F1EE] shrink-0"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="text-sm font-bold truncate">{item.name}</div>
                          <div className="text-xs text-white/60">{item.categoryLabel}</div>
                          <div className="text-xs font-extrabold text-[#FFD629] mt-0.5">
                            ₹{item.price.toLocaleString('en-IN')}
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-white/40 shrink-0" />
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
