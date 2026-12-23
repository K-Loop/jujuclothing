import { Truck, ShieldCheck, RefreshCw, Gift } from 'lucide-react';
import { motion } from 'framer-motion';
import {
  VIEWPORT_CONFIG,
  staggerContainer,
  fadeScaleUp,
  EASE_EDITORIAL,
  SPRING_SNAPPY,
} from '../motion/variants';

const BENEFITS = [
  { icon: Truck, label: 'Pan India Shipping' },
  { icon: ShieldCheck, label: 'Secure Payments' },
  { icon: RefreshCw, label: 'Easy Returns' },
  { icon: Gift, label: 'Exclusive Offers' },
];

export default function BenefitsBar() {
  return (
    <section className="bg-[#101113] py-4 sm:py-6 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          variants={{
            hidden: { opacity: 0, y: 32 },
            visible: {
              opacity: 1,
              y: 0,
              transition: {
                duration: 0.6,
                ease: EASE_EDITORIAL,
                ...staggerContainer(0.08, 0.08).visible.transition,
              },
            },
          }}
          className="bg-[#1B1D20] border border-white/10 rounded-xl grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-white/10"
        >
          {BENEFITS.map(({ icon: Icon, label }) => (
            <motion.div
              key={label}
              variants={fadeScaleUp}
              whileHover={{ y: -2, transition: SPRING_SNAPPY }}
              className="flex items-center justify-center gap-3 px-4 py-4 sm:py-5 text-white group"
            >
              <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-[#FFD629] lg:text-white lg:group-hover:text-[#FFD629] transition-colors shrink-0" />
              <span className="text-xs sm:text-sm lg:text-[15px] font-semibold tracking-wide">
                {label}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
