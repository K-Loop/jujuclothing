import { useState, useEffect, useMemo, useCallback } from 'react';
import { ShopContext } from './shopStore';

const CART_STORAGE_KEY = 'juujee_cart_v1';
const WISHLIST_STORAGE_KEY = 'juujee_wishlist_v1';

const SAMPLE_ORDERS = {
  'JUJ-2026-104': {
    id: 'JUJ-2026-104',
    status: 'In Transit — Pan India Express',
    eta: 'Expected Delivery in 2 Days',
    items: ['Argentina Jersey (L, MESSI 10)', 'Oversized Tee (L)'],
  },
  'JUJ-2026-209': {
    id: 'JUJ-2026-209',
    status: 'Embroidery Quality Check Complete',
    eta: 'Dispatching Tonight',
    items: ['Custom Embroidered Tee (M)'],
  },
};

export function ShopProvider({ children }) {
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem(WISHLIST_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
    } catch {
      // ignore storage errors
    }
  }, [wishlist]);

  const showToast = useCallback((message) => {
    setToast({ id: Date.now(), message });
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(timer);
  }, [toast]);

  const addToCart = useCallback(
    (product, { size = 'L', customText = '', quantity = 1, customSpecs = null } = {}) => {
      const cleanCustom = customText.trim();
      const itemKey = `${product.id}__${size}__${cleanCustom}`;

      setCart((prev) => {
        const existing = prev.find((item) => item.key === itemKey);
        if (existing) {
          return prev.map((item) =>
            item.key === itemKey ? { ...item, quantity: item.quantity + quantity } : item
          );
        }
        return [
          ...prev,
          {
            key: itemKey,
            id: product.id,
            name: product.name,
            price: product.price,
            originalPrice: product.originalPrice,
            image: product.image,
            size,
            customText: cleanCustom,
            customSpecs,
            quantity,
          },
        ];
      });

      showToast(`${product.name} (${size}) added to cart`);
    },
    [showToast]
  );

  const updateCartQuantity = useCallback((key, delta) => {
    setCart((prev) =>
      prev
        .map((item) => (item.key === key ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const removeFromCart = useCallback((key) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const toggleWishlist = useCallback(
    (productId, productName) => {
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        const next = exists ? prev.filter((id) => id !== productId) : [...prev, productId];
        showToast(
          exists
            ? `Removed ${productName || 'item'} from wishlist`
            : `Saved ${productName || 'item'} to wishlist`
        );
        return next;
      });
    },
    [showToast]
  );

  const isWishlisted = useCallback((productId) => wishlist.includes(productId), [wishlist]);

  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);
  const cartSubtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart]
  );

  const lookupOrder = useCallback((orderId) => {
    const clean = orderId.trim().toUpperCase();
    return SAMPLE_ORDERS[clean] || null;
  }, []);

  const value = useMemo(
    () => ({
      cart,
      wishlist,
      cartCount,
      cartSubtotal,
      isCartOpen,
      setIsCartOpen,
      isSearchOpen,
      setIsSearchOpen,
      isAccountOpen,
      setIsAccountOpen,
      isMobileMenuOpen,
      setIsMobileMenuOpen,
      toast,
      showToast,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
      isWishlisted,
      lookupOrder,
    }),
    [
      cart,
      wishlist,
      cartCount,
      cartSubtotal,
      isCartOpen,
      isSearchOpen,
      isAccountOpen,
      isMobileMenuOpen,
      toast,
      showToast,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
      isWishlisted,
      lookupOrder,
    ]
  );

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}
