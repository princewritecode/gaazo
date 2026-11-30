import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';
import Loader from '../components/Loader';
import Message from '../components/Message';
import { useAuth } from '../hooks/useAuth';
import api, { getErrorMessage } from '../utils/api';
import { formatDate, formatPrice } from '../utils/format';

export default function OrderScreen() {
  const { id } = useParams();
  const { userInfo } = useAuth();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionLoading, setActionLoading] = useState(false);
  const [actionError, setActionError] = useState('');

  useEffect(() => {
    let active = true;
    const loadOrder = async () => {
      setLoading(true);
      setError('');
      try {
        const { data } = await api.get(`/orders/${id}`);
        if (active) setOrder(data);
      } catch (err) {
        if (active) setError(getErrorMessage(err));
      } finally {
        if (active) setLoading(false);
      }
    };
    loadOrder();
    return () => {
      active = false;
    };
  }, [id]);

  const handlePayOrder = async () => {
    setActionLoading(true);
    setActionError('');
    try {
      const { data } = await api.put(`/orders/${id}/pay`, {
        id: `DEMO-${Date.now()}`,
        status: 'COMPLETED',
        update_time: new Date().toISOString(),
        payer: { email_address: userInfo.email },
      });
      setOrder((prev) => ({ ...prev, ...data }));
    } catch (err) {
      setActionError(getErrorMessage(err));
    } finally {
      setActionLoading(false);
    }
  };

  const handleDeliverOrder = async () => {
    setActionLoading(true);
    setActionError('');
    try {
      const { data } = await api.put(`/orders/${id}/deliver`);
      setOrder((prev) => ({ ...prev, ...data }));
    } catch (err) {
      setActionError(getErrorMessage(err));
    } finally {
      setActionLoading(false);
    }
  };

  if (loading) return <Loader />;

  if (error || !order) {
    return <Message variant="error">{error || 'Order not found'}</Message>;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Order Receipt
          </p>
          <h1 className="font-display text-2xl font-bold text-slate-900 font-mono break-all">
            #{order._id}
          </h1>
        </div>
        <span className="text-sm text-slate-500">Placed on {formatDate(order.createdAt)}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
              <h2 className="font-display text-base font-bold text-slate-900">Shipping</h2>
              <div className="text-sm text-slate-600 space-y-1">
                <p className="font-medium text-slate-900">{order.user?.name}</p>
                <p>
                  <a href={`mailto:${order.user?.email}`} className="text-blue-600 hover:underline">
                    {order.user?.email}
                  </a>
                </p>
                <p>
                  {order.shippingAddress.address}, {order.shippingAddress.city}{' '}
                  {order.shippingAddress.postalCode}, {order.shippingAddress.country}
                </p>
              </div>
              {order.isDelivered ? (
                <Message variant="success">Delivered on {formatDate(order.deliveredAt)}</Message>
              ) : (
                <Message variant="warning">Not delivered yet</Message>
              )}
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
              <h2 className="font-display text-base font-bold text-slate-900">Payment</h2>
              <p className="text-sm text-slate-600">
                Method: <span className="font-semibold text-slate-900">{order.paymentMethod}</span>
              </p>
              {order.isPaid ? (
                <Message variant="success">Paid on {formatDate(order.paidAt)}</Message>
              ) : (
                <Message variant="warning">Awaiting payment</Message>
              )}
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
            <h2 className="font-display text-lg font-bold text-slate-900">Items</h2>
            <div className="divide-y divide-slate-100">
              {order.orderItems.map((item) => (
                <div
                  key={item._id || item.product}
                  className="py-3.5 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-12 h-12 rounded-xl object-cover bg-slate-100 shrink-0"
                    />
                    <Link
                      to={`/product/${item.product}`}
                      className="font-medium text-sm text-slate-900 hover:text-blue-600 line-clamp-1"
                    >
                      {item.name}
                    </Link>
                  </div>
                  <span className="text-sm text-slate-600 tabular-nums shrink-0">
                    {item.qty} &times; {formatPrice(item.price)} ={' '}
                    <strong className="text-slate-900">{formatPrice(item.qty * item.price)}</strong>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-4">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-xs sticky top-24">
            <h2 className="font-display text-lg font-bold text-slate-900">Order Summary</h2>

            {actionError && <Message variant="error">{actionError}</Message>}

            <div className="space-y-2.5 text-sm">
              <div className="flex justify-between text-slate-600">
                <span>Items</span>
                <span className="tabular-nums text-slate-900 font-medium">
                  {formatPrice(order.itemsPrice)}
                </span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Shipping</span>
                <span className="tabular-nums text-slate-900 font-medium">
                  {order.shippingPrice === 0 ? 'Free' : formatPrice(order.shippingPrice)}
                </span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Tax</span>
                <span className="tabular-nums text-slate-900 font-medium">
                  {formatPrice(order.taxPrice)}
                </span>
              </div>
              <div className="border-t border-slate-200 pt-3 flex justify-between text-base font-bold text-slate-900">
                <span>Total</span>
                <span className="tabular-nums">{formatPrice(order.totalPrice)}</span>
              </div>
            </div>

            {!order.isPaid && (
              <button
                type="button"
                onClick={handlePayOrder}
                disabled={actionLoading}
                className="btn btn-primary w-full rounded-xl h-11 font-semibold"
              >
                {actionLoading ? 'Processing...' : `Pay ${formatPrice(order.totalPrice)}`}
              </button>
            )}

            {userInfo?.isAdmin && order.isPaid && !order.isDelivered && (
              <button
                type="button"
                onClick={handleDeliverOrder}
                disabled={actionLoading}
                className="btn btn-secondary w-full rounded-xl h-11 font-semibold"
              >
                {actionLoading ? 'Updating...' : 'Mark as Delivered'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
