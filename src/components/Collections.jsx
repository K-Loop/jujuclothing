import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { products } from '../data/products';
import ProductCard from './ProductCard';
import {
  VIEWPORT_CONFIG,
  staggerContainer,
  fadeInUp,
  lineExpand,
  EASE_EDITORIAL,
  SPRING_SNAPPY,
} from '../motion/variants';

export default function Collections() {
  const featuredProducts = products.filter((item) => item.featuredHome).slice(0, 4);

  return (
    <section id="collections" className="bg-[#101113] py-8 sm:py-12 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Animated Section Heading with Horizontal Rules */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          variants={staggerContainer(0.08, 0)}
          className="flex items-center justify-center gap-4 sm:gap-6 mb-7 sm:mb-9"
        >
          <motion.div
            variants={lineExpand}
            style={{ transformOrigin: 'right center' }}
            className="h-px flex-1 max-w-[160px] sm:max-w-[260px] bg-white/15"
          />
          <motion.h2
            variants={fadeInUp}
            className="text-xl sm:text-2xl lg:text-[26px] font-extrabold text-white tracking-tight text-center"
          >
            Our Collections
          </motion.h2>
          <motion.div
            variants={lineExpand}
            style={{ transformOrigin: 'left center' }}
            className="h-px flex-1 max-w-[160px] sm:max-w-[260px] bg-white/15"
          />
        </motion.div>

        {/* Staggered whileInView Grid: 4 Product Cards + 1 Wider Promotional Banner */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          variants={staggerContainer(0.1, 0.05)}
          className="grid grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_1fr_1.65fr] gap-3.5 sm:gap-5 items-stretch"
        >
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}

          {/* Right Promotional Banner */}
          <motion.div
            variants={{
              hidden: { opacity: 0, x: 40, scale: 0.96 },
              visible: {
                opacity: 1,
                x: 0,
                scale: 1,
                transition: { duration: 0.7, ease: EASE_EDITORIAL },
              },
            }}
            whileHover={{ y: -6, transition: SPRING_SNAPPY }}
            className="col-span-2 lg:col-span-1 relative rounded-2xl overflow-hidden bg-[#141619] border border-white/10 min-h-[260px] sm:min-h-[300px] lg:min-h-full flex items-center shadow-[0_14px_34px_rgba(0,0,0,0.35)] group"
          >
            <img
              src="/assets/promo-stay-trendy.jpg"
              alt="Fashion model wearing an oversized black T-shirt"
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover object-right transition-transform duration-700 group-hover:scale-106"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#101113] via-[#101113]/80 to-transparent" />

            <div className="relative z-10 p-6 sm:p-7 max-w-[68%] sm:max-w-[62%]">
              <h3 className="font-script text-3xl sm:text-[34px] text-white leading-[1.12] -rotate-2">
                Stay Trendy
                <span className="block">Stay You!</span>
              </h3>

              {/* Animated Yellow Brush Underline */}
              <motion.svg
                aria-hidden="true"
                viewBox="0 0 180 18"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={VIEWPORT_CONFIG}
                transition={{ delay: 0.25, duration: 0.65, ease: EASE_EDITORIAL }}
                style={{ transformOrigin: 'left center' }}
                className="w-36 sm:w-44 h-3.5 text-[#FFD629] mt-2 -rotate-1"
                fill="currentColor"
              >
                <path d="M4 9 C48 2, 132 3, 176 7 C179 11, 173 15, 165 14 C118 11, 52 12, 8 15 C2 15, 1 11, 4 9 Z" />
              </motion.svg>

              <motion.div
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.95 }}
                transition={SPRING_SNAPPY}
                className="mt-5 inline-block"
              >
                <Link
                  to="/shop"
                  className="inline-flex items-center gap-2 bg-[#FFD629] hover:bg-[#ffe15c] text-[#101113] font-bold text-xs sm:text-sm px-5 py-2.5 rounded-full transition-colors shadow-md"
                >
                  <span>Explore More</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
