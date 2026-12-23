import { useEffect, useRef, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, ArrowRight, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { heroSlides } from '../data/products';
import { EASE_EDITORIAL, SPRING_SNAPPY } from '../motion/variants';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);

  const sectionRef = useRef(null);
  const parallaxRef = useRef(null);

  const currentSlide = heroSlides[activeIndex];

  const goToSlide = useCallback(
    (index) => {
      const target = (index + heroSlides.length) % heroSlides.length;
      setDirection(target >= activeIndex ? 1 : -1);
      setActiveIndex(target);
    },
    [activeIndex]
  );

  const nextSlide = useCallback(() => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % heroSlides.length);
  }, []);

  const prevSlide = useCallback(() => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  }, []);

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % heroSlides.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [isPaused]);

  // GSAP ScrollTrigger parallax on outer image container (never clashes with child Framer Motion)
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !sectionRef.current || !parallaxRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.to(parallaxRef.current, {
        yPercent: 10,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative w-full bg-[#101113] overflow-hidden border-b border-white/10"
    >
      {/* Background Slide Media with GSAP Parallax Wrapper & Framer Motion Clip Reveal */}
      <div
        ref={parallaxRef}
        className="relative lg:absolute inset-0 w-full h-[260px] sm:h-[340px] lg:h-full overflow-hidden"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide.id}
            initial={{
              clipPath: direction > 0 ? 'inset(0% 0% 0% 14%)' : 'inset(0% 14% 0% 0%)',
              opacity: 0.45,
              scale: 1.08,
            }}
            animate={{
              clipPath: 'inset(0% 0% 0% 0%)',
              opacity: 1,
              scale: 1.02,
            }}
            exit={{
              opacity: 0.3,
              scale: 1.04,
            }}
            transition={{ duration: 0.75, ease: EASE_EDITORIAL }}
            className="w-full h-full"
          >
            <img
              src={currentSlide.image}
              alt={currentSlide.imageAlt}
              className="w-full h-full object-cover object-[78%_center] lg:object-right"
            />
          </motion.div>
        </AnimatePresence>

        <div className="hidden lg:block absolute inset-0 bg-gradient-to-r from-[#101113] via-[#101113]/88 to-transparent pointer-events-none" />
        <div className="lg:hidden absolute inset-0 bg-gradient-to-t from-[#101113] via-[#101113]/35 to-transparent pointer-events-none" />
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-14 py-8 sm:py-12 lg:py-16 min-h-[310px] lg:min-h-[540px] flex items-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide.id}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0, x: direction > 0 ? -24 : 24, transition: { duration: 0.24 } }}
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.08, delayChildren: 0.05 },
              },
            }}
            className="w-full lg:w-[50%] flex flex-col items-center text-center"
          >
            {/* Handwritten Script Brand Title + Tilted Yellow Crown */}
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 24, scale: 0.94 },
                visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: EASE_EDITORIAL } },
              }}
              className="relative inline-block pt-4"
            >
              <motion.svg
                aria-hidden="true"
                viewBox="0 0 44 30"
                initial={{ rotate: -24, scale: 0.6, opacity: 0 }}
                animate={{ rotate: -12, scale: 1, opacity: 1 }}
                transition={{ delay: 0.25, ...SPRING_SNAPPY }}
                className="w-9 h-6 text-[#FFD629] absolute -top-1 left-2 sm:left-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 24 L3 9 L14 16 L22 4 L30 16 L41 9 L39 24 Z" />
                <circle cx="3" cy="7" r="1.5" fill="currentColor" />
                <circle cx="22" cy="3" r="1.5" fill="currentColor" />
                <circle cx="41" cy="7" r="1.5" fill="currentColor" />
              </motion.svg>
              <span className="font-script text-[38px] sm:text-[48px] lg:text-[54px] text-white leading-none inline-block -rotate-2">
                {currentSlide.brandScript}
              </span>
            </motion.div>

            {/* Main Bold Heading */}
            <motion.h1
              variants={{
                hidden: { opacity: 0, y: 26 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE_EDITORIAL } },
              }}
              className="mt-3 text-2xl sm:text-3xl lg:text-[34px] font-extrabold uppercase tracking-tight text-white leading-[1.15] max-w-md"
            >
              {currentSlide.heading}
            </motion.h1>

            {/* Animated Yellow Brush-Stroke Highlight Banner */}
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE_EDITORIAL } },
              }}
              className="relative mt-3 inline-flex items-center justify-center px-6 py-1.5"
            >
              <motion.svg
                aria-hidden="true"
                viewBox="0 0 320 56"
                preserveAspectRatio="none"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.25, duration: 0.6, ease: EASE_EDITORIAL }}
                style={{ transformOrigin: 'left center' }}
                className="absolute inset-0 w-full h-full text-[#FFD629]"
                fill="currentColor"
              >
                <path d="M12 10 C75 4, 245 3, 309 8 C317 16, 315 39, 305 46 C230 53, 82 51, 10 47 C2 37, 4 19, 12 10 Z" />
              </motion.svg>
              <span className="relative z-10 font-script text-2xl sm:text-[28px] text-[#101113] leading-none">
                {currentSlide.highlight}
              </span>
            </motion.div>

            {/* Three Selling Points */}
            <motion.ul
              variants={{
                hidden: { opacity: 0, y: 18 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE_EDITORIAL } },
              }}
              className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 max-w-md"
            >
              {currentSlide.points.map((point) => (
                <li
                  key={point}
                  className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-white/95"
                >
                  <span className="w-4.5 h-4.5 rounded-full bg-[#FFD629] text-[#101113] flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3 stroke-[3]" />
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </motion.ul>

            {/* Interactive CTA */}
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE_EDITORIAL } },
              }}
              className="mt-7"
            >
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.96 }} transition={SPRING_SNAPPY}>
                <Link
                  to={currentSlide.ctaLink}
                  className="inline-flex items-center gap-2.5 bg-white hover:bg-[#FFD629] text-[#101113] font-bold text-sm sm:text-base px-7 py-3 rounded-full transition-colors duration-200 shadow-lg"
                >
                  <span>{currentSlide.ctaText}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Left / Right Slider Arrows */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        type="button"
        onClick={prevSlide}
        aria-label="Previous hero slide"
        className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/95 hover:bg-[#FFD629] text-[#101113] flex items-center justify-center shadow-lg transition-colors cursor-pointer"
      >
        <ChevronLeft className="w-5 h-5" />
      </motion.button>

      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        type="button"
        onClick={nextSlide}
        aria-label="Next hero slide"
        className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/95 hover:bg-[#FFD629] text-[#101113] flex items-center justify-center shadow-lg transition-colors cursor-pointer"
      >
        <ChevronRight className="w-5 h-5" />
      </motion.button>

      {/* Pagination Dots */}
      <div className="relative lg:absolute lg:bottom-5 left-0 right-0 z-20 flex items-center justify-center gap-2 pb-5 lg:pb-0">
        {heroSlides.map((slide, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={slide.id}
              type="button"
              onClick={() => goToSlide(index)}
              aria-label={`Show slide ${index + 1}: ${slide.heading}`}
              className="relative p-1 cursor-pointer"
            >
              <span
                className={`block h-2.5 rounded-full transition-all duration-300 ${
                  isActive ? 'w-7 bg-white' : 'w-2.5 bg-white/40 hover:bg-white/70'
                }`}
              />
            </button>
          );
        })}
      </div>
    </section>
  );
}
