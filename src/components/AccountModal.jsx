import { useState } from 'react';
import { Link } from 'react-router-dom';
import { X, Heart, Package, ShoppingCart } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import { products } from '../data/products';
import { useShop } from '../context/shopStore';
import { EASE_EDITORIAL } from '../motion/variants';

export default function AccountModal() {
  const {
    isAccountOpen,
    setIsAccountOpen,
    wishlist,
    toggleWishlist,
    addToCart,
    lookupOrder,
  } = useShop();

  const [orderInput, setOrderInput] = useState('JUJ-2026-104');
  const [orderResult, setOrderResult] = useState(() => lookupOrder('JUJ-2026-104'));
  const [searched, setSearched] = useState(false);

  const savedProducts = products.filter((p) => wishlist.includes(p.id));

  const handleTrack = (e) => {
    e.preventDefault();
    setSearched(true);
    setOrderResult(lookupOrder(orderInput));
  };

  return (
    <AnimatePresence>
      {isAccountOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setIsAccountOpen(false)}
        >
          <motion.div
            role="dialog"
            aria-label="Wishlist and Order Tracking"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg bg-[#16181C] border border-white/15 rounded-2xl shadow-2xl text-white overflow-hidden"
          >
            <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between">
              <h2 className="text-lg font-extrabold">Your Saved Items &amp; Order Tracker</h2>
              <button
                type="button"
                onClick={() => setIsAccountOpen(false)}
                aria-label="Close dialog"
                className="p-1.5 rounded-full hover:bg-white/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 space-y-6 max-h-[78vh] overflow-y-auto">
              <div className="bg-[#1B1D20] border border-white/10 rounded-xl p-4">
                <div className="flex items-center gap-2 text-sm font-bold text-[#FFD629] mb-2">
                  <Package className="w-4 h-4" />
                  <span>Track Your Order</span>
                </div>

                <form onSubmit={handleTrack} className="flex gap-2">
                  <input
                    type="text"
                    value={orderInput}
                    onChange={(e) => setOrderInput(e.target.value)}
                    placeholder="Order ID (e.g. JUJ-2026-104)"
                    className="flex-1 bg-[#101113] border border-white/15 rounded-lg px-3 py-2 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#FFD629]"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-lg bg-[#FFD629] text-[#101113] font-bold text-xs sm:text-sm cursor-pointer hover:bg-[#ffe15c]"
                  >
                    Track
                  </button>
                </form>

                <div className="mt-2 flex items-center gap-2 text-[11px] text-white/55">
                  <span>Demo IDs:</span>
                  {['JUJ-2026-104', 'JUJ-2026-209'].map((demoId) => (
                    <button
                      key={demoId}
                      type="button"
                      onClick={() => {
                        setOrderInput(demoId);
                        setSearched(true);
                        setOrderResult(lookupOrder(demoId));
                      }}
                      className="underline hover:text-[#FFD629] cursor-pointer"
                    >
                      {demoId}
                    </button>
                  ))}
                </div>

                {orderResult ? (
                  <div className="mt-3 p-3 rounded-lg bg-[#101113] border border-white/10 text-xs space-y-1">
                    <div className="font-bold text-white">{orderResult.id}</div>
                    <div className="text-[#FFD629] font-semibold">{orderResult.status}</div>
                    <div className="text-white/70">{orderResult.eta}</div>
                    <div className="text-white/55 pt-1">{orderResult.items.join(' • ')}</div>
                  </div>
                ) : (
                  searched && (
                    <p className="mt-3 text-xs text-white/65">
                      No local record for that ID. Contact us on WhatsApp{' '}
                      <a
                        href="https://wa.me/916379618281"
                        target="_blank"
                        rel="noreferrer"
                        className="text-[#FFD629] underline"
                      >
                        6379618281
                      </a>{' '}
                      for live tracking.
                    </p>
                  )
                )}
              </div>

              <div>
                <div className="flex items-center gap-2 text-sm font-bold mb-3">
                  <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
                  <span>Wishlist ({savedProducts.length})</span>
                </div>

                {savedProducts.length === 0 ? (
                  <p className="text-sm text-white/60">
                    Tap the heart icon on any T-shirt or jersey to save it here.
                  </p>
                ) : (
                  <div className="space-y-2.5">
                    {savedProducts.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center gap-3 bg-[#1B1D20] border border-white/10 rounded-xl p-2.5"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-14 h-14 rounded-lg object-cover bg-[#F2F1EE] shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <Link
                            to={`/product/${item.id}`}
                            onClick={() => setIsAccountOpen(false)}
                            className="text-sm font-bold hover:text-[#FFD629] truncate block"
                          >
                            {item.name}
                          </Link>
                          <span className="text-xs font-bold text-[#FFD629]">
                            ₹{item.price.toLocaleString('en-IN')}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => addToCart(item, { size: 'L', quantity: 1 })}
                          className="p-2 rounded-lg bg-[#1769E8] hover:bg-blue-600 text-white cursor-pointer"
                          aria-label={`Add ${item.name} to cart`}
                        >
                          <ShoppingCart className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleWishlist(item.id, item.name)}
                          className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white cursor-pointer"
                          aria-label={`Remove ${item.name} from wishlist`}
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <a
                href="https://wa.me/916379618281"
                target="_blank"
                rel="noreferrer"
                className="w-full py-2.5 rounded-full bg-white text-[#101113] font-bold text-sm flex items-center justify-center gap-2 hover:bg-[#FFD629] transition-colors"
              >
                <FaWhatsapp className="w-4 h-4 text-[#25D366]" />
                <span>Need Help? WhatsApp 6379618281</span>
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
