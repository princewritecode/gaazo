import { Link, useNavigate } from 'react-router';
import { FaArrowRight, FaShoppingBag, FaTrash } from 'react-icons/fa';
import Message from '../components/Message';
import { useAuth } from '../hooks/useAuth';
import { useCart } from '../hooks/useCart';
import { formatPrice } from '../utils/format';

export default function CartScreen() {
  const navigate = useNavigate();
  const { userInfo } = useAuth();
  const { cartItems, totalQty, itemsPrice, shippingPrice, addToCart, removeFromCart } = useCart();

  const handleCheckout = () => {
    navigate(userInfo ? '/shipping' : '/login?redirect=/shipping');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">Shopping Cart</h1>
        {cartItems.length > 0 && (
          <span className="text-sm text-slate-500">
            {totalQty} {totalQty === 1 ? 'item' : 'items'}
          </span>
        )}
      </div>

      {cartItems.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-3xl p-12 text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
            <FaShoppingBag className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <h2 className="font-display text-lg font-bold text-slate-900">Your cart is empty</h2>
            <p className="text-sm text-slate-500">Explore our latest hardware and add items to continue.</p>
          </div>
          <Link to="/" className="btn btn-primary rounded-xl px-6">
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 space-y-3">
            {cartItems.map((item) => (
              <div
                key={item._id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white border border-slate-200 rounded-2xl p-4 shadow-xs"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 object-cover rounded-xl bg-slate-100 shrink-0"
                  />
                  <div className="min-w-0 space-y-1">
                    <Link
                      to={`/product/${item._id}`}
                      className="font-display font-semibold text-slate-900 hover:text-blue-600 line-clamp-1 transition-colors"
                    >
                      {item.name}
                    </Link>
                    <p className="text-sm font-semibold text-slate-600 tabular-nums">
                      {formatPrice(item.price)}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 self-end sm:self-center">
                  <select
                    value={item.qty}
                    onChange={(e) => addToCart(item, Number(e.target.value))}
                    aria-label={`Quantity for ${item.name}`}
                    className="select select-bordered select-sm w-20 rounded-xl bg-slate-50"
                  >
                    {Array.from({ length: Math.min(item.countInStock, 10) }, (_, i) => i + 1).map(
                      (num) => (
                        <option key={num} value={num}>
                          {num}
                        </option>
                      )
                    )}
                  </select>

                  <button
                    type="button"
                    onClick={() => removeFromCart(item._id)}
                    aria-label={`Remove ${item.name}`}
                    className="btn btn-ghost btn-sm btn-square rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50"
                  >
                    <FaTrash className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-4">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-xs sticky top-24">
              <h2 className="font-display text-lg font-bold text-slate-900">Order Summary</h2>

              <div className="space-y-2.5 text-sm">
                <div className="flex justify-between text-slate-600">
                  <span>Subtotal ({totalQty} items)</span>
                  <span className="font-semibold text-slate-900 tabular-nums">
                    {formatPrice(itemsPrice)}
                  </span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Estimated Shipping</span>
                  <span className="font-semibold text-slate-900 tabular-nums">
                    {shippingPrice === 0 ? 'Free' : formatPrice(shippingPrice)}
                  </span>
                </div>
              </div>

              {itemsPrice <= 100 && (
                <Message variant="info" className="text-xs">
                  Add {formatPrice(100 - itemsPrice)} more for complimentary shipping.
                </Message>
              )}

              <button
                type="button"
                onClick={handleCheckout}
                className="btn btn-primary w-full rounded-xl h-11 gap-2 font-semibold"
              >
                <span>Proceed to Checkout</span>
                <FaArrowRight className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
