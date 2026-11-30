import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import CheckoutSteps from '../components/CheckoutSteps';
import Message from '../components/Message';
import { useCart } from '../hooks/useCart';
import api, { getErrorMessage } from '../utils/api';
import { formatPrice } from '../utils/format';

export default function PlaceOrderScreen() {
  const navigate = useNavigate();
  const {
    cartItems,
    shippingAddress,
    paymentMethod,
    itemsPrice,
    shippingPrice,
    taxPrice,
    totalPrice,
    clearCart,
  } = useCart();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!shippingAddress.address) {
      navigate('/shipping', { replace: true });
    } else if (!paymentMethod) {
      navigate('/payment', { replace: true });
    }
  }, [shippingAddress.address, paymentMethod, navigate]);

  const handlePlaceOrder = async () => {
    setLoading(true);
    setError('');
    try {
      const { data } = await api.post('/orders', {
        orderItems: cartItems.map((item) => ({
          product: item._id,
          qty: item.qty,
        })),
        shippingAddress,
        paymentMethod,
      });
      clearCart();
      navigate(`/order/${data._id}`);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <CheckoutSteps currentStep={4} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-1.5">
              <h2 className="font-display text-sm font-bold uppercase tracking-wider text-slate-400">
                Shipping To
              </h2>
              <p className="text-sm font-medium text-slate-900">{shippingAddress.address}</p>
              <p className="text-sm text-slate-500">
                {shippingAddress.city}, {shippingAddress.postalCode} &bull; {shippingAddress.country}
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-1.5">
              <h2 className="font-display text-sm font-bold uppercase tracking-wider text-slate-400">
                Payment Method
              </h2>
              <p className="text-sm font-medium text-slate-900">{paymentMethod}</p>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
            <h2 className="font-display text-lg font-bold text-slate-900">Order Items</h2>
            {cartItems.length === 0 ? (
              <Message variant="info">
                Your cart is empty.{' '}
                <Link to="/" className="underline font-semibold">
                  Go back
                </Link>
              </Message>
            ) : (
              <div className="divide-y divide-slate-100">
                {cartItems.map((item) => (
                  <div key={item._id} className="py-3.5 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3.5 min-w-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-12 h-12 rounded-xl object-cover bg-slate-100 shrink-0"
                      />
                      <Link
                        to={`/product/${item._id}`}
                        className="font-medium text-sm text-slate-900 hover:text-blue-600 line-clamp-1"
                      >
                        {item.name}
                      </Link>
                    </div>
                    <span className="text-sm text-slate-600 tabular-nums shrink-0">
                      {item.qty} &times; {formatPrice(item.price)} ={' '}
                      <strong className="text-slate-900">
                        {formatPrice(item.qty * item.price)}
                      </strong>
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-4">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-xs sticky top-24">
            <h2 className="font-display text-lg font-bold text-slate-900">Order Summary</h2>

            {error && <Message variant="error">{error}</Message>}

            <div className="space-y-2.5 text-sm">
              <div className="flex justify-between text-slate-600">
                <span>Items</span>
                <span className="tabular-nums text-slate-900 font-medium">
                  {formatPrice(itemsPrice)}
                </span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Shipping</span>
                <span className="tabular-nums text-slate-900 font-medium">
                  {shippingPrice === 0 ? 'Free' : formatPrice(shippingPrice)}
                </span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Tax (15%)</span>
                <span className="tabular-nums text-slate-900 font-medium">
                  {formatPrice(taxPrice)}
                </span>
              </div>
              <div className="border-t border-slate-200 pt-3 flex justify-between text-base font-bold text-slate-900">
                <span>Total</span>
                <span className="tabular-nums">{formatPrice(totalPrice)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handlePlaceOrder}
              disabled={loading || cartItems.length === 0}
              className="btn btn-primary w-full rounded-xl h-11 font-semibold"
            >
              {loading ? 'Placing Order...' : 'Place Order'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
