import { useMemo, useState } from 'react';
import { CartContext } from './contexts';

const STORAGE_KEY = 'gaazo_cart';

const DEFAULT_CART = {
  cartItems: [],
  shippingAddress: {
    address: '',
    city: '',
    postalCode: '',
    country: '',
  },
  paymentMethod: 'PayPal',
};

function roundCurrency(num) {
  return Math.round((num + Number.EPSILON) * 100) / 100;
}

function readStoredCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_CART;
    const parsed = JSON.parse(raw);
    return {
      cartItems: Array.isArray(parsed.cartItems) ? parsed.cartItems : [],
      shippingAddress: { ...DEFAULT_CART.shippingAddress, ...parsed.shippingAddress },
      paymentMethod: parsed.paymentMethod || DEFAULT_CART.paymentMethod,
    };
  } catch {
    return DEFAULT_CART;
  }
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState(readStoredCart);

  const updateCart = (updater) => {
    setCart((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  };

  const addToCart = (product, qty) => {
    updateCart((prev) => {
      const item = {
        _id: product._id,
        name: product.name,
        image: product.image,
        price: product.price,
        countInStock: product.countInStock,
        qty,
      };
      const exists = prev.cartItems.find((x) => x._id === item._id);
      const cartItems = exists
        ? prev.cartItems.map((x) => (x._id === item._id ? item : x))
        : [...prev.cartItems, item];
      return { ...prev, cartItems };
    });
  };

  const removeFromCart = (id) => {
    updateCart((prev) => ({
      ...prev,
      cartItems: prev.cartItems.filter((x) => x._id !== id),
    }));
  };

  const saveShippingAddress = (shippingAddress) => {
    updateCart((prev) => ({ ...prev, shippingAddress }));
  };

  const savePaymentMethod = (paymentMethod) => {
    updateCart((prev) => ({ ...prev, paymentMethod }));
  };

  const clearCart = () => {
    updateCart((prev) => ({ ...prev, cartItems: [] }));
  };

  const totals = useMemo(() => {
    const totalQty = cart.cartItems.reduce((sum, item) => sum + item.qty, 0);
    const itemsPrice = roundCurrency(
      cart.cartItems.reduce((sum, item) => sum + item.price * item.qty, 0)
    );
    const shippingPrice = itemsPrice === 0 ? 0 : roundCurrency(itemsPrice > 100 ? 0 : 10);
    const taxPrice = roundCurrency(0.15 * itemsPrice);
    const totalPrice = roundCurrency(itemsPrice + shippingPrice + taxPrice);
    return { totalQty, itemsPrice, shippingPrice, taxPrice, totalPrice };
  }, [cart.cartItems]);

  return (
    <CartContext.Provider
      value={{
        ...cart,
        ...totals,
        addToCart,
        removeFromCart,
        saveShippingAddress,
        savePaymentMethod,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
