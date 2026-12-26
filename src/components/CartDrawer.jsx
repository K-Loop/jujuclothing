import { useState } from 'react';
import { Link } from 'react-router-dom';
import { X, Plus, Minus, Trash2, ShoppingBag, CheckCircle2 } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import { useShop } from '../context/shopStore';
import { EASE_EDITORIAL, SPRING_SNAPPY } from '../motion/variants';
import JerseyPreviewSVG from './JerseyPreviewSVG';

export default function CartDrawer() {
  const {
    cart,
    cartCount,
    cartSubtotal,
    isCartOpen,
    setIsCartOpen,
    updateCartQuantity,
    removeFromCart,
    clearCart,
  } = useShop();

  const [placedOrderId, setPlacedOrderId] = useState(null);

  const closeDrawer = () => {
    setPlacedOrderId(null);
    setIsCartOpen(false);
  };

  const handleCheckout = () => {
    const newId = `JUJ-2026-${Math.floor(300 + Math.random() * 699)}`;
    setPlacedOrderId(newId);
    clearCart();
  };

  const whatsappText = encodeURIComponent(
    `Hi Juujee Outlets! I want to order:\n${cart
      .map(
        (item, idx) =>
          `${idx + 1}. ${item.name} (Size: ${item.size}${
            item.customText ? `, Custom: ${item.customText}` : ''
          }) x${item.quantity} - ₹${(item.price * item.quantity).toLocaleString('en-IN')}`
      )
      .join('\n')}\nTotal: ₹${cartSubtotal.toLocaleString('en-IN')}`
  );

  return (
    <AnimatePresence>
      {isCartOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-xs"
          onClick={closeDrawer}
        >
          <motion.aside
            aria-label="Shopping Cart"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.36, ease: EASE_EDITORIAL }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-[#16181C] text-white h-full flex flex-col border-l border-white/10 shadow-2xl"
          >
            <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-[#FFD629]" />
                <h2 className="text-lg font-extrabold">Your Cart ({cartCount})</h2>
              </div>
              <motion.button
                whileTap={{ scale: 0.88 }}
                type="button"
                onClick={closeDrawer}
                aria-label="Close cart"
                className="p-2 rounded-full hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </motion.button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
              {placedOrderId ? (
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={SPRING_SNAPPY}
                  className="h-full flex flex-col items-center justify-center text-center py-8 px-4"
                >
                  <CheckCircle2 className="w-14 h-14 text-[#FFD629] mb-4" />
                  <h3 className="text-xl font-extrabold">Order Confirmed!</h3>
                  <p className="text-sm text-white/75 mt-2">
                    Thank you for shopping with Juujee Outlets. Your Pan India express order ID is{' '}
                    <span className="text-[#FFD629] font-bold">{placedOrderId}</span>.
                  </p>
                  <Link
                    to="/shop"
                    onClick={closeDrawer}
                    className="mt-6 bg-white hover:bg-[#FFD629] text-[#101113] font-bold text-sm px-6 py-2.5 rounded-full transition-colors"
                  >
                    Continue Shopping
                  </Link>
                </motion.div>
              ) : cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-10">
                  <div className="w-16 h-16 rounded-full bg-[#1B1D20] flex items-center justify-center mb-4">
                    <ShoppingBag className="w-7 h-7 text-white/40" />
                  </div>
                  <p className="text-base font-bold">Your cart is empty</p>
                  <p className="text-sm text-white/60 mt-1 max-w-xs">
                    Explore customised T-shirts, match jerseys, and precision embroidery pieces.
                  </p>
                  <Link
                    to="/shop"
                    onClick={closeDrawer}
                    className="mt-5 bg-[#FFD629] hover:bg-[#ffe15c] text-[#101113] font-bold text-sm px-6 py-2.5 rounded-full transition-colors"
                  >
                    Browse Collections
                  </Link>
                </div>
              ) : (
                <AnimatePresence initial={false}>
                  {cart.map((item) => (
                    <motion.div
                      key={item.key}
                      layout
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: 40 }}
                      transition={{ duration: 0.25 }}
                      className="flex gap-3.5 bg-[#1B1D20] border border-white/10 rounded-xl p-3"
                    >
                      <Link
                        to={item.customSpecs ? '/#customise' : `/product/${item.id}`}
                        onClick={closeDrawer}
                        className={`w-20 h-20 rounded-lg overflow-hidden shrink-0 ${
                          item.customSpecs ? 'bg-[#101113] border border-white/10' : 'bg-[#F2F1EE]'
                        }`}
                      >
                        {item.customSpecs ? (
                          <JerseyPreviewSVG
                            {...item.customSpecs}
                            view="back"
                            className="w-full h-full p-1"
                          />
                        ) : (
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />
                        )}
                      </Link>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <Link
                            to={item.customSpecs ? '/#customise' : `/product/${item.id}`}
                            onClick={closeDrawer}
                            className="text-sm font-bold text-white hover:text-[#FFD629] truncate"
                          >
                            {item.name}
                          </Link>
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.key)}
                            aria-label={`Remove ${item.name}`}
                            className="text-white/45 hover:text-rose-400 transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="text-xs text-white/65 mt-0.5">
                          Size: <span className="text-white font-semibold">{item.size}</span>
                          {item.customSpecs && (
                            <span className="inline-flex items-center gap-1 ml-2 align-middle">
                              <span
                                className="w-2.5 h-2.5 rounded-full border border-white/30 inline-block"
                                style={{ backgroundColor: item.customSpecs.baseColor }}
                              />
                              <span
                                className="w-2.5 h-2.5 rounded-full border border-white/30 inline-block"
                                style={{ backgroundColor: item.customSpecs.accentColor }}
                              />
                            </span>
                          )}
                          {item.customText && (
                            <span className="block text-[#FFD629] truncate mt-0.5">
                              {item.customText}
                            </span>
                          )}
                        </div>

                        <div className="mt-2.5 flex items-center justify-between">
                          <span className="text-sm font-extrabold text-[#FFD629]">
                            ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                          </span>

                          <div className="flex items-center gap-1.5 bg-[#101113] rounded-lg px-1.5 py-1 border border-white/10">
                            <button
                              type="button"
                              onClick={() => updateCartQuantity(item.key, -1)}
                              aria-label="Decrease quantity"
                              className="p-1 text-white/75 hover:text-white cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="text-xs font-bold w-5 text-center">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateCartQuantity(item.key, 1)}
                              aria-label="Increase quantity"
                              className="p-1 text-white/75 hover:text-white cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </div>

            {cart.length > 0 && !placedOrderId && (
              <div className="p-5 border-t border-white/10 bg-[#101113] space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-white/70">Pan India Shipping</span>
                  <span className="text-[#FFD629] font-bold">FREE</span>
                </div>
                <div className="flex items-center justify-between text-base font-extrabold">
                  <span>Subtotal</span>
                  <span>₹{cartSubtotal.toLocaleString('en-IN')}</span>
                </div>

                <div className="grid grid-cols-1 gap-2.5 pt-1">
                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    type="button"
                    onClick={handleCheckout}
                    className="w-full py-3 rounded-full bg-[#FFD629] hover:bg-[#ffe15c] text-[#101113] font-extrabold text-sm transition-colors cursor-pointer"
                  >
                    Place Order Now
                  </motion.button>

                  <a
                    href={`https://wa.me/916379618281?text=${whatsappText}`}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full py-2.5 rounded-full bg-white hover:bg-neutral-100 text-[#101113] font-bold text-sm flex items-center justify-center gap-2 transition-colors"
                  >
                    <FaWhatsapp className="w-4 h-4 text-[#25D366]" />
                    <span>Order via WhatsApp</span>
                  </a>
                </div>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
