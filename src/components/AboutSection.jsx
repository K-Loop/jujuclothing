import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { motion } from 'framer-motion';
import {
  VIEWPORT_CONFIG,
  staggerContainer,
  fadeInUp,
  EASE_EDITORIAL,
  SPRING_SNAPPY,
} from '../motion/variants';

const ABOUT_HIGHLIGHTS = [
  'Premium Quality',
  'Customised Options',
  'Trendy Collection',
  'Pan India Shipping',
];

export default function AboutSection() {
  return (
    <section id="about" className="bg-[#101113] py-10 sm:py-14 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          variants={staggerContainer(0.08, 0.08)}
          className="rounded-2xl bg-[#16181C] border border-white/10 shadow-2xl p-6 sm:p-10 lg:p-12"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Copy & CTA */}
            <div className="lg:col-span-6">
              <motion.span
                variants={fadeInUp}
                className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#FFD629]"
              >
                ABOUT JUUJEE OUTLETS
              </motion.span>

              <motion.h2
                variants={fadeInUp}
                className="mt-2 text-2xl sm:text-3xl lg:text-[36px] font-extrabold text-white leading-tight"
              >
                Your One-Stop Fashion Destination
              </motion.h2>

              <motion.p
                variants={fadeInUp}
                className="mt-4 text-sm sm:text-[15px] text-white/80 leading-relaxed max-w-xl"
              >
                At Juujee Outlets, we bring you premium quality T-shirts, jerseys and
                customised apparel at unbeatable prices. Style meets comfort, only at
                Juujee!
              </motion.p>

              <motion.div variants={fadeInUp} className="mt-6">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.96 }}
                  transition={SPRING_SNAPPY}
                  className="inline-block"
                >
                  <Link
                    to="/shop"
                    className="inline-flex items-center gap-2 bg-white hover:bg-[#FFD629] text-[#101113] font-bold text-xs sm:text-sm px-6 py-2.5 rounded-full transition-colors shadow-md"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </motion.div>
              </motion.div>
            </div>

            {/* Middle Highlights List */}
            <div className="lg:col-span-4 lg:border-l lg:border-white/10 lg:pl-8">
              <motion.ul
                variants={staggerContainer(0.09, 0.16)}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3.5"
              >
                {ABOUT_HIGHLIGHTS.map((item) => (
                  <motion.li
                    key={item}
                    variants={{
                      hidden: { opacity: 0, x: 24 },
                      visible: {
                        opacity: 1,
                        x: 0,
                        transition: { duration: 0.5, ease: EASE_EDITORIAL },
                      },
                    }}
                    className="flex items-center gap-3 text-sm sm:text-[15px] font-semibold text-white"
                  >
                    <span className="w-5 h-5 rounded-full bg-[#FFD629] text-[#101113] flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </span>
                    <span>{item}</span>
                  </motion.li>
                ))}
              </motion.ul>
            </div>

            {/* Right Handwritten Signature */}
            <motion.div
              variants={{
                hidden: { opacity: 0, scale: 0.82, rotate: -14 },
                visible: {
                  opacity: 1,
                  scale: 1,
                  rotate: -6,
                  transition: { duration: 0.65, ease: EASE_EDITORIAL },
                },
              }}
              className="lg:col-span-2 lg:text-right"
            >
              <span className="font-script text-3xl sm:text-4xl text-[#FFD629] inline-block">
                Be Bold.
                <span className="block">Be You.</span>
              </span>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
