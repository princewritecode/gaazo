import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import Loader from '../components/Loader';
import Message from '../components/Message';
import { useAuth } from '../hooks/useAuth';
import api, { getErrorMessage } from '../utils/api';
import { formatDate, formatPrice } from '../utils/format';

export default function ProfileScreen() {
  const { userInfo, updateProfile } = useAuth();

  const [name, setName] = useState(userInfo?.name || '');
  const [email, setEmail] = useState(userInfo?.email || '');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState('');
  const [saveSuccess, setSaveSuccess] = useState('');

  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(true);
  const [ordersError, setOrdersError] = useState('');

  useEffect(() => {
    let active = true;
    const loadOrders = async () => {
      try {
        const { data } = await api.get('/orders/mine');
        if (active) setOrders(data);
      } catch (err) {
        if (active) setOrdersError(getErrorMessage(err));
      } finally {
        if (active) setOrdersLoading(false);
      }
    };
    loadOrders();
    return () => {
      active = false;
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaveError('');
    setSaveSuccess('');

    if (password && password !== confirmPassword) {
      setSaveError('Passwords do not match');
      return;
    }

    setSaving(true);
    try {
      const payload = { name, email };
      if (password) payload.password = password;
      await updateProfile(payload);
      setPassword('');
      setConfirmPassword('');
      setSaveSuccess('Profile updated');
    } catch (err) {
      setSaveError(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      <div className="lg:col-span-4">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5 shadow-xs">
          <div>
            <h1 className="font-display text-xl font-bold text-slate-900">Profile Settings</h1>
            <p className="text-xs text-slate-500 mt-0.5">Manage your account details</p>
          </div>

          {saveError && <Message variant="error">{saveError}</Message>}
          {saveSuccess && <Message variant="success">{saveSuccess}</Message>}

          <form onSubmit={handleSubmit} className="space-y-3.5">
            <div className="space-y-1">
              <label htmlFor="prof-name" className="block text-sm font-medium text-slate-700">
                Name
              </label>
              <input
                id="prof-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="input input-bordered w-full rounded-xl bg-slate-50/60 focus:bg-white"
              />
            </div>

            <div className="space-y-1">
              <label htmlFor="prof-email" className="block text-sm font-medium text-slate-700">
                Email
              </label>
              <input
                id="prof-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input input-bordered w-full rounded-xl bg-slate-50/60 focus:bg-white"
              />
            </div>

            <div className="space-y-1">
              <label htmlFor="prof-pass" className="block text-sm font-medium text-slate-700">
                New Password (optional)
              </label>
              <input
                id="prof-pass"
                type="password"
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Leave blank to keep current"
                className="input input-bordered w-full rounded-xl bg-slate-50/60 focus:bg-white"
              />
            </div>

            <div className="space-y-1">
              <label htmlFor="prof-confirm" className="block text-sm font-medium text-slate-700">
                Confirm New Password
              </label>
              <input
                id="prof-confirm"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="input input-bordered w-full rounded-xl bg-slate-50/60 focus:bg-white"
              />
            </div>

            <button
              type="submit"
              disabled={saving}
              className="btn btn-primary w-full rounded-xl mt-2"
            >
              {saving ? 'Saving...' : 'Update Profile'}
            </button>
          </form>
        </div>
      </div>

      <div className="lg:col-span-8 space-y-4">
        <h2 className="font-display text-xl font-bold text-slate-900">Order History</h2>

        {ordersLoading ? (
          <Loader />
        ) : ordersError ? (
          <Message variant="error">{ordersError}</Message>
        ) : orders.length === 0 ? (
          <Message variant="info">You have not placed any orders yet.</Message>
        ) : (
          <div className="overflow-x-auto bg-white border border-slate-200 rounded-2xl shadow-xs">
            <table className="table">
              <thead>
                <tr className="text-xs uppercase tracking-wider text-slate-400 border-slate-200">
                  <th>Order ID</th>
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
                    <td className="font-mono text-xs text-slate-600">{order._id.slice(-8)}</td>
                    <td className="text-sm text-slate-600">{formatDate(order.createdAt)}</td>
                    <td className="text-sm font-semibold text-slate-900 tabular-nums">
                      {formatPrice(order.totalPrice)}
                    </td>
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
                          Processing
                        </span>
                      )}
                    </td>
                    <td className="text-right">
                      <Link
                        to={`/order/${order._id}`}
                        className="btn btn-ghost btn-xs rounded-lg text-slate-700"
                      >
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
    </div>
  );
}
