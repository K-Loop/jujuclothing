import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingCart, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useShop } from '../context/shopStore';
import { fadeInUp, SPRING_SNAPPY } from '../motion/variants';

export default function ProductCard({ product }) {
  const { addToCart, toggleWishlist, isWishlisted } = useShop();
  const [justAdded, setJustAdded] = useState(false);
  const wishlisted = isWishlisted(product.id);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, { size: product.sizes?.[2] || 'L', quantity: 1 });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product.id, product.name);
  };

  return (
    <motion.article
      variants={fadeInUp}
      whileHover={{ y: -8, transition: SPRING_SNAPPY }}
      className="product-card bg-white rounded-2xl p-2.5 sm:p-3.5 flex flex-col justify-between text-[#101113] shadow-[0_12px_30px_rgba(0,0,0,0.28)]"
    >
      <div>
        <Link
          to={`/product/${product.id}`}
          className="relative block aspect-square rounded-xl overflow-hidden bg-[#F2F1EE] mb-3 group"
        >
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-108"
          />

          <motion.button
            type="button"
            onClick={handleWishlist}
            whileHover={{ scale: 1.12 }}
            whileTap={{ scale: 0.78 }}
            animate={wishlisted ? { scale: [1, 1.28, 1] } : { scale: 1 }}
            transition={{ duration: 0.3 }}
            aria-label={
              wishlisted
                ? `Remove ${product.name} from wishlist`
                : `Add ${product.name} to wishlist`
            }
            className={`absolute top-2.5 right-2.5 w-8 h-8 rounded-full flex items-center justify-center shadow-sm transition-colors cursor-pointer ${
              wishlisted
                ? 'bg-rose-500 text-white'
                : 'bg-white/95 text-[#101113]/75 hover:text-rose-500'
            }`}
          >
            <Heart className={`w-4 h-4 ${wishlisted ? 'fill-current' : ''}`} />
          </motion.button>
        </Link>

        <Link to={`/product/${product.id}`} className="block px-0.5">
          <h3 className="text-sm sm:text-[15px] font-bold text-[#101113] truncate hover:text-[#1769E8] transition-colors">
            {product.name}
          </h3>
        </Link>

        <div className="flex items-baseline gap-2 mt-1 px-0.5">
          <span className="text-sm sm:text-base font-extrabold text-[#1769E8]">
            ₹{product.price.toLocaleString('en-IN')}
          </span>
          {product.originalPrice && (
            <span className="text-xs text-neutral-400 line-through">
              ₹{product.originalPrice.toLocaleString('en-IN')}
            </span>
          )}
        </div>
      </div>

      <motion.button
        type="button"
        onClick={handleAddToCart}
        whileTap={{ scale: 0.96 }}
        className={`mt-3 w-full py-2.5 px-3 rounded-xl text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer overflow-hidden ${
          justAdded
            ? 'bg-[#1769E8] text-white'
            : 'bg-[#1B1D20] hover:bg-[#101113] text-white'
        }`}
      >
        <AnimatePresence mode="wait" initial={false}>
          {justAdded ? (
            <motion.span
              key="added"
              initial={{ y: 12, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -12, opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="inline-flex items-center gap-2"
            >
              <Check className="w-4 h-4" />
              <span>Added to Cart</span>
            </motion.span>
          ) : (
            <motion.span
              key="default"
              initial={{ y: 12, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -12, opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="inline-flex items-center gap-2"
            >
              <ShoppingCart className="w-4 h-4" />
              <span>Add to Cart</span>
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    </motion.article>
  );
}
