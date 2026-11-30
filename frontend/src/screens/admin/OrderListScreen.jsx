import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import Loader from '../../components/Loader';
import Message from '../../components/Message';
import api, { getErrorMessage } from '../../utils/api';
import { formatDate, formatPrice } from '../../utils/format';

export default function OrderListScreen() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    const loadOrders = async () => {
      try {
        const { data } = await api.get('/orders');
        if (active) setOrders(data);
      } catch (err) {
        if (active) setError(getErrorMessage(err));
      } finally {
        if (active) setLoading(false);
      }
    };
    loadOrders();
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Admin</p>
        <h1 className="font-display text-2xl font-bold text-slate-900">Orders</h1>
      </div>

      {loading ? (
        <Loader />
      ) : error ? (
        <Message variant="error">{error}</Message>
      ) : orders.length === 0 ? (
        <Message variant="info">No orders found.</Message>
      ) : (
        <div className="overflow-x-auto bg-white border border-slate-200 rounded-2xl shadow-xs">
          <table className="table">
            <thead>
              <tr className="text-xs uppercase tracking-wider text-slate-400 border-slate-200">
                <th>ID</th>
                <th>Customer</th>
                <th>Date</th>
                <th>Total</th>
                <th>Paid</th>
                <th>Delivered</th>
                <th />
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {orders.map((order) => (
                <tr key={order._id} className="hover:bg-slate-50/70">
                  <td className="font-mono text-xs text-slate-500">{order._id.slice(-8)}</td>
                  <td className="font-medium text-slate-900">
                    {order.user?.name || 'Deleted User'}
                  </td>
                  <td className="text-sm text-slate-600">{formatDate(order.createdAt)}</td>
                  <td className="font-semibold tabular-nums">{formatPrice(order.totalPrice)}</td>
                  <td>
                    {order.isPaid ? (
                      <span className="inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
                        {formatDate(order.paidAt)}
                      </span>
                    ) : (
                      <span className="inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-600">
                        Unpaid
                      </span>
                    )}
                  </td>
                  <td>
                    {order.isDelivered ? (
                      <span className="inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
                        {formatDate(order.deliveredAt)}
                      </span>
                    ) : (
                      <span className="inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-50 text-amber-700 border border-amber-200">
                        Pending
                      </span>
                    )}
                  </td>
                  <td className="text-right">
                    <Link to={`/order/${order._id}`} className="btn btn-ghost btn-xs rounded-lg">
                      Details
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
