import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Heart,
  ShoppingCart,
  Check,
  Truck,
  ShieldCheck,
  Sparkles,
  Plus,
  Minus,
} from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { products } from '../data/products';
import { useShop } from '../context/shopStore';
import ProductCard from '../components/ProductCard';
import {
  VIEWPORT_CONFIG,
  staggerContainer,
  fadeInUp,
  EASE_EDITORIAL,
  SPRING_SNAPPY,
} from '../motion/variants';

function ProductDetailsContent({ product }) {
  const related = products.filter((p) => p.id !== product.id).slice(0, 4);

  const { addToCart, toggleWishlist, isWishlisted, setIsCartOpen } = useShop();

  const [selectedSize, setSelectedSize] = useState(product.sizes?.[2] || 'L');
  const [quantity, setQuantity] = useState(1);
  const [customText, setCustomText] = useState('');
  const [addedFeedback, setAddedFeedback] = useState(false);

  const wishlisted = isWishlisted(product.id);

  const handleAdd = () => {
    addToCart(product, { size: selectedSize, customText, quantity });
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1400);
  };

  const whatsappDirect = `https://wa.me/916379618281?text=${encodeURIComponent(
    `Hi Juujee Outlets! I want to enquire about ${product.name} (Size: ${selectedSize}${
      customText ? `, Custom: ${customText}` : ''
    }).`
  )}`;

  const discountPct = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <main className="bg-[#101113] text-white py-8 sm:py-12 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <Link
          to={`/shop?category=${product.category}`}
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-white/65 hover:text-[#FFD629] mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to {product.categoryLabel}</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Product Gallery Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
            className="lg:col-span-6 bg-[#F2F1EE] rounded-2xl overflow-hidden aspect-square relative shadow-2xl"
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
            {product.badge && (
              <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#101113] text-[#FFD629] text-xs font-bold uppercase tracking-wider">
                {product.badge}
              </span>
            )}
          </motion.div>

          {/* Staggered Details Column */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer(0.07, 0.05)}
            className="lg:col-span-6 space-y-5"
          >
            <motion.div variants={fadeInUp}>
              <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#FFD629]">
                {product.categoryLabel}
              </span>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white mt-1.5">
                {product.name}
              </h1>

              <div className="flex items-center gap-3 mt-3">
                <span className="text-2xl sm:text-3xl font-extrabold text-[#FFD629]">
                  ₹{product.price.toLocaleString('en-IN')}
                </span>
                {product.originalPrice && (
                  <>
                    <span className="text-base text-white/45 line-through">
                      ₹{product.originalPrice.toLocaleString('en-IN')}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#1769E8] text-white text-xs font-bold">
                      {discountPct}% OFF
                    </span>
                  </>
                )}
              </div>
            </motion.div>

            <motion.p
              variants={fadeInUp}
              className="text-sm sm:text-base text-white/75 leading-relaxed"
            >
              {product.description}
            </motion.p>

            {/* Size Picker */}
            <motion.div variants={fadeInUp}>
              <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-white/70 mb-2.5">
                <span>Select Size</span>
                <span className="text-white">{selectedSize}</span>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {product.sizes.map((size) => (
                  <motion.button
                    key={size}
                    whileTap={{ scale: 0.92 }}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`min-w-[48px] px-4 py-2.5 rounded-xl text-sm font-bold transition-colors cursor-pointer ${
                      selectedSize === size
                        ? 'bg-[#FFD629] text-[#101113]'
                        : 'bg-[#1B1D20] text-white hover:bg-white/10 border border-white/10'
                    }`}
                  >
                    {size}
                  </motion.button>
                ))}
              </div>
            </motion.div>

            {product.customizable && (
              <motion.div
                variants={fadeInUp}
                className="bg-[#1B1D20] border border-white/10 rounded-xl p-4"
              >
                <label
                  htmlFor="custom-text-input"
                  className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#FFD629] mb-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Custom Personalisation (Optional)</span>
                </label>
                <input
                  id="custom-text-input"
                  type="text"
                  value={customText}
                  onChange={(e) => setCustomText(e.target.value)}
                  placeholder={product.customHint || 'Enter custom name, number, or design note'}
                  className="w-full bg-[#101113] border border-white/15 rounded-lg px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#FFD629]"
                />
              </motion.div>
            )}

            <motion.div variants={fadeInUp} className="flex flex-wrap items-center gap-3 pt-1">
              <div className="flex items-center gap-2 bg-[#1B1D20] border border-white/10 rounded-full px-3 py-2">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="p-1 text-white/75 hover:text-white cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="text-sm font-extrabold w-6 text-center">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="p-1 text-white/75 hover:text-white cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.96 }}
                transition={SPRING_SNAPPY}
                type="button"
                onClick={handleAdd}
                className={`flex-1 min-w-[190px] py-3.5 px-6 rounded-full font-extrabold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                  addedFeedback
                    ? 'bg-[#1769E8] text-white'
                    : 'bg-[#FFD629] hover:bg-[#ffe15c] text-[#101113]'
                }`}
              >
                {addedFeedback ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Added to Cart</span>
                  </>
                ) : (
                  <>
                    <ShoppingCart className="w-4 h-4" />
                    <span>Add to Cart</span>
                  </>
                )}
              </motion.button>

              <motion.button
                whileTap={{ scale: 0.82 }}
                type="button"
                onClick={() => toggleWishlist(product.id, product.name)}
                aria-label="Toggle wishlist"
                className={`w-12 h-12 rounded-full flex items-center justify-center border transition-colors cursor-pointer ${
                  wishlisted
                    ? 'bg-rose-500 border-rose-500 text-white'
                    : 'bg-[#1B1D20] border-white/15 text-white hover:border-rose-400'
                }`}
              >
                <Heart className={`w-5 h-5 ${wishlisted ? 'fill-current' : ''}`} />
              </motion.button>
            </motion.div>

            <motion.div variants={fadeInUp} className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setIsCartOpen(true)}
                className="px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/15 text-xs font-bold cursor-pointer"
              >
                Open Cart Drawer
              </button>

              <a
                href={whatsappDirect}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#101113] hover:bg-[#FFD629] text-xs font-bold transition-colors"
              >
                <FaWhatsapp className="w-4 h-4 text-[#25D366]" />
                <span>Custom Bulk Enquiry</span>
              </a>

              {product.category === 'jerseys' && (
                <Link
                  to="/#customise"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1769E8] hover:bg-blue-600 text-white text-xs font-bold transition-colors"
                >
                  <span>Change Colours in Jersey Studio</span>
                </Link>
              )}
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-white/10 text-xs sm:text-sm"
            >
              <div className="bg-[#1B1D20] rounded-xl p-3.5 border border-white/5">
                <div className="text-white/50 text-xs">Fabric Quality</div>
                <div className="font-semibold text-white mt-0.5">{product.fabric}</div>
              </div>
              <div className="bg-[#1B1D20] rounded-xl p-3.5 border border-white/5">
                <div className="text-white/50 text-xs">Fit Profile</div>
                <div className="font-semibold text-white mt-0.5">{product.fit}</div>
              </div>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="flex flex-wrap gap-5 text-xs text-white/70 pt-1"
            >
              <span className="flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-[#FFD629]" /> Pan India Shipping
              </span>
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#FFD629]" /> Quality Checked Before Dispatch
              </span>
            </motion.div>
          </motion.div>
        </div>

        {/* Related Collections with whileInView */}
        <section className="mt-14 pt-10 border-t border-white/10">
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            variants={fadeInUp}
            className="text-xl sm:text-2xl font-extrabold mb-6"
          >
            You May Also Like
          </motion.h2>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            variants={staggerContainer(0.08, 0.05)}
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-5"
          >
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </motion.div>
        </section>
      </div>
    </main>
  );
}

export default function ProductDetails() {
  const { id } = useParams();
  const product = products.find((p) => p.id === id) || products[0];
  return <ProductDetailsContent key={product.id} product={product} />;
}
