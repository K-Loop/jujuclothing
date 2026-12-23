import { ArrowRight } from 'lucide-react';
import { FaInstagram } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { instagramPosts } from '../data/products';
import {
  VIEWPORT_CONFIG,
  staggerContainer,
  fadeInUp,
  fadeScaleUp,
  lineExpand,
  EASE_EDITORIAL,
  SPRING_SNAPPY,
} from '../motion/variants';

export default function InstagramGallery() {
  return (
    <section className="bg-[#F7F5F2] text-[#101113] py-12 sm:py-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Centered Heading with Animated Flanking Lines */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          variants={staggerContainer(0.08, 0)}
          className="flex items-center justify-center gap-4 sm:gap-6 mb-8 sm:mb-10"
        >
          <motion.div
            variants={lineExpand}
            style={{ transformOrigin: 'right center' }}
            className="h-px flex-1 max-w-[140px] sm:max-w-[260px] bg-[#101113]/15"
          />
          <motion.h2
            variants={fadeInUp}
            className="text-xl sm:text-2xl lg:text-[26px] font-extrabold tracking-tight text-[#101113] text-center"
          >
            Follow Us on Instagram
          </motion.h2>
          <motion.div
            variants={lineExpand}
            style={{ transformOrigin: 'left center' }}
            className="h-px flex-1 max-w-[140px] sm:max-w-[260px] bg-[#101113]/15"
          />
        </motion.div>

        {/* Staggered 6 Square Photos + Follow CTA */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          variants={staggerContainer(0.08, 0.06)}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-[repeat(6,1fr)_auto] gap-3.5 sm:gap-4 items-center"
        >
          {instagramPosts.map((post) => (
            <motion.a
              key={post.id}
              variants={fadeScaleUp}
              whileHover={{ y: -6, transition: SPRING_SNAPPY }}
              href="https://instagram.com/juujee_outlets"
              target="_blank"
              rel="noreferrer"
              className="group relative aspect-square rounded-xl overflow-hidden bg-neutral-200 shadow-sm block"
            >
              <img
                src={post.image}
                alt={post.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-108"
              />
              <div className="absolute inset-0 bg-[#101113]/0 group-hover:bg-[#101113]/40 transition-colors flex items-center justify-center">
                <FaInstagram className="w-6 h-6 text-white opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300" />
              </div>
            </motion.a>
          ))}

          {/* Right CTA Block */}
          <motion.div
            variants={{
              hidden: { opacity: 0, x: 24 },
              visible: {
                opacity: 1,
                x: 0,
                transition: { duration: 0.6, ease: EASE_EDITORIAL },
              },
            }}
            className="col-span-2 sm:col-span-3 lg:col-span-1 flex flex-col items-center justify-center pt-3 lg:pt-0 lg:pl-3"
          >
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={SPRING_SNAPPY}
              href="https://instagram.com/juujee_outlets"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2.5 bg-[#101113] hover:bg-[#1769E8] text-white font-bold text-sm px-6 py-3 rounded-full transition-colors shadow-md whitespace-nowrap"
            >
              <FaInstagram className="w-4 h-4 text-[#FFD629]" />
              <span>Follow Us</span>
              <ArrowRight className="w-4 h-4" />
            </motion.a>
            <span className="mt-2 text-xs sm:text-sm font-semibold text-neutral-600">
              @juujee_outlets
            </span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
