import { useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { ArrowLeft, SlidersHorizontal, Palette, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { products } from '../data/products';
import { categories } from '../data/categories';
import ProductCard from '../components/ProductCard';
import { staggerContainer, fadeInUp, EASE_EDITORIAL } from '../motion/variants';

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get('category') || 'all';
  const searchQuery = searchParams.get('q') || '';

  const filteredProducts = useMemo(() => {
    return products.filter((item) => {
      const matchCat = activeCategory === 'all' || item.category === activeCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.categoryLabel.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [activeCategory, searchQuery]);

  const activeCategoryObj = categories.find((c) => c.slug === activeCategory);

  const selectCategory = (slug) => {
    const next = new URLSearchParams(searchParams);
    if (slug === 'all') {
      next.delete('category');
    } else {
      next.set('category', slug);
    }
    setSearchParams(next);
  };

  return (
    <main className="bg-[#101113] min-h-[75vh] py-10 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-white/10"
        >
          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/60 hover:text-[#FFD629] mb-3"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Home</span>
            </Link>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white">
              {activeCategoryObj ? activeCategoryObj.name : 'All Collections'}
            </h1>
            <p className="text-sm text-white/65 mt-1.5 max-w-xl">
              {activeCategoryObj
                ? activeCategoryObj.description
                : 'Explore customised T-shirts, football & cricket jerseys, oversized streetwear, and custom embroidery.'}
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-semibold text-white/65">
            <SlidersHorizontal className="w-4 h-4 text-[#FFD629]" />
            <span>{filteredProducts.length} items</span>
          </div>
        </motion.div>

        {/* Filter Chips */}
        <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar py-5">
          <button
            type="button"
            onClick={() => selectCategory('all')}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold shrink-0 transition-colors cursor-pointer ${
              activeCategory === 'all'
                ? 'bg-[#FFD629] text-[#101113]'
                : 'bg-[#1B1D20] text-white/80 hover:text-white border border-white/10'
            }`}
          >
            All Products
          </button>

          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => selectCategory(cat.slug)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold shrink-0 transition-colors cursor-pointer ${
                activeCategory === cat.slug
                  ? 'bg-[#FFD629] text-[#101113]'
                  : 'bg-[#1B1D20] text-white/80 hover:text-white border border-white/10'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {searchQuery && (
          <div className="mb-5 flex items-center gap-3 text-sm text-white/75">
            <span>
              Showing results for <strong className="text-[#FFD629]">&ldquo;{searchQuery}&rdquo;</strong>
            </span>
            <button
              type="button"
              onClick={() => {
                const next = new URLSearchParams(searchParams);
                next.delete('q');
                setSearchParams(next);
              }}
              className="text-xs underline hover:text-white cursor-pointer"
            >
              Clear search
            </button>
          </div>
        )}

        {filteredProducts.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: EASE_EDITORIAL }}
            className="bg-[#1B1D20] border border-white/10 rounded-2xl p-10 text-center"
          >
            <p className="text-lg font-bold">No products match this filter</p>
            <button
              type="button"
              onClick={() => setSearchParams({})}
              className="mt-4 bg-[#FFD629] text-[#101113] font-bold text-sm px-6 py-2.5 rounded-full cursor-pointer"
            >
              Show All Products
            </button>
          </motion.div>
        ) : (
          <motion.div
            key={`${activeCategory}-${searchQuery}`}
            initial="hidden"
            animate="visible"
            variants={staggerContainer(0.07, 0.04)}
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-5"
          >
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </motion.div>
        )}

        {/* Quick Link Banner to Live Custom Jersey Studio */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
          className="mt-10 rounded-2xl bg-[#16181C] border border-white/10 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
        >
          <div className="flex items-start gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-[#FFD629]/15 border border-[#FFD629]/30 text-[#FFD629] flex items-center justify-center shrink-0">
              <Palette className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-extrabold text-white">
                Want Custom Jersey Colours, Patterns &amp; Numbers?
              </h2>
              <p className="text-xs sm:text-sm text-white/65 mt-1">
                Launch our live interactive Jersey Studio to change body colour, stripes, collar,
                fabric GSM, name, and squad number in real time.
              </p>
            </div>
          </div>

          <Link
            to="/#customise"
            className="shrink-0 inline-flex items-center gap-2 bg-[#FFD629] hover:bg-[#ffe15c] text-[#101113] font-extrabold text-xs sm:text-sm px-6 py-3 rounded-full transition-colors"
          >
            <span>Open Jersey Studio</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </main>
  );
}
