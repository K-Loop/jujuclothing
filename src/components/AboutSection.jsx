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
          className="grid grid-cols-1 lg:grid-cols-12 rounded-2xl overflow-hidden bg-[#16181C] border border-white/10 shadow-2xl"
        >
          {/* Left Showroom Photograph with Clip-Path Wipe Reveal */}
          <motion.div
            variants={{
              hidden: { clipPath: 'inset(0% 100% 0% 0%)', opacity: 0.5 },
              visible: {
                clipPath: 'inset(0% 0% 0% 0%)',
                opacity: 1,
                transition: { duration: 0.9, ease: EASE_EDITORIAL },
              },
            }}
            className="lg:col-span-5 relative min-h-[260px] sm:min-h-[340px] lg:min-h-[380px] overflow-hidden"
          >
            <motion.img
              variants={{
                hidden: { scale: 1.12 },
                visible: { scale: 1, transition: { duration: 1.05, ease: EASE_EDITORIAL } },
              }}
              src="/assets/about-showroom.jpg"
              alt="Juujee Outlets modern retail showroom displaying custom T-shirts and jerseys"
              loading="lazy"
              className="w-full h-full object-cover"
            />
            <div className="hidden lg:block absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#16181C] to-transparent" />
          </motion.div>

          {/* Right Brand Copy & Staggered Highlights */}
          <motion.div
            variants={staggerContainer(0.08, 0.12)}
            className="lg:col-span-7 p-6 sm:p-8 lg:p-10 relative flex flex-col justify-center"
          >
            <motion.span
              variants={fadeInUp}
              className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#FFD629]"
            >
              ABOUT JUUJEE OUTLETS
            </motion.span>

            <motion.h2
              variants={fadeInUp}
              className="mt-2 text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-white leading-tight"
            >
              Your One-Stop Fashion Destination
            </motion.h2>

            <div className="mt-5 grid grid-cols-1 md:grid-cols-[1.35fr_1fr] gap-6 items-start">
              <div>
                <motion.p
                  variants={fadeInUp}
                  className="text-sm sm:text-[15px] text-white/80 leading-relaxed"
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

              {/* 4 Benefits List */}
              <div className="flex flex-col justify-between">
                <motion.ul
                  variants={staggerContainer(0.09, 0.2)}
                  className="space-y-3"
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
                      className="flex items-center gap-2.5 text-sm font-semibold text-white"
                    >
                      <span className="w-5 h-5 rounded-full bg-[#FFD629] text-[#101113] flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3 stroke-[3]" />
                      </span>
                      <span>{item}</span>
                    </motion.li>
                  ))}
                </motion.ul>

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
                  className="mt-6 md:mt-8 md:text-right"
                >
                  <span className="font-script text-2xl sm:text-3xl text-[#FFD629] inline-block">
                    Be Bold.
                    <span className="block">Be You.</span>
                  </span>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
