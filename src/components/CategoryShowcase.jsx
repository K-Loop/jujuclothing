import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { categories } from '../data/categories';
import {
  VIEWPORT_CONFIG,
  staggerContainer,
  fadeScaleUp,
  SPRING_SNAPPY,
} from '../motion/variants';

export default function CategoryShowcase() {
  return (
    <section className="bg-[#101113] py-9 sm:py-11 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          variants={staggerContainer(0.08, 0.05)}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="flex lg:grid lg:grid-cols-6 gap-5 sm:gap-6 overflow-x-auto lg:overflow-visible no-scrollbar snap-x snap-mandatory pb-2 lg:pb-0"
        >
          {categories.map((category) => (
            <motion.div
              key={category.id}
              variants={fadeScaleUp}
              whileHover={{ y: -8, transition: SPRING_SNAPPY }}
              className="shrink-0 w-[122px] sm:w-[140px] lg:w-auto snap-start"
            >
              <Link
                to={`/shop?category=${category.slug}`}
                className="group flex flex-col items-center text-center"
              >
                <div className="relative w-28 h-28 sm:w-32 sm:h-32 lg:w-36 lg:h-36 rounded-full p-[3px] bg-gradient-to-tr from-[#1769E8] via-[#FFD629] to-[#1769E8] transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3">
                  <div className="w-full h-full rounded-full p-1 bg-[#101113]">
                    <div className="w-full h-full rounded-full overflow-hidden bg-[#1B1D20]">
                      <img
                        src={category.image}
                        alt={category.name}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </div>
                  </div>
                </div>

                <span className="mt-3 text-sm sm:text-[15px] font-semibold text-white group-hover:text-[#FFD629] transition-colors">
                  {category.name}
                </span>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
