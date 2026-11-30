import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import { FaArrowLeft } from 'react-icons/fa';
import Loader from '../../components/Loader';
import Message from '../../components/Message';
import api, { getErrorMessage } from '../../utils/api';

export default function UserEditScreen() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    const loadUser = async () => {
      try {
        const { data } = await api.get(`/users/${id}`);
        if (active) {
          setName(data.name || '');
          setEmail(data.email || '');
          setIsAdmin(Boolean(data.isAdmin));
        }
      } catch (err) {
        if (active) setError(getErrorMessage(err));
      } finally {
        if (active) setLoading(false);
      }
    };
    loadUser();
    return () => {
      active = false;
    };
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      await api.put(`/users/${id}`, { name, email, isAdmin });
      navigate('/admin/userlist');
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="max-w-md mx-auto space-y-5">
      <Link
        to="/admin/userlist"
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-900"
      >
        <FaArrowLeft className="w-3 h-3" />
        <span>Back to Users</span>
      </Link>

      <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xs space-y-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Admin</p>
          <h1 className="font-display text-2xl font-bold text-slate-900">Edit User</h1>
        </div>

        {error && <Message variant="error">{error}</Message>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="u-name" className="block text-sm font-medium text-slate-700">
              Name
            </label>
            <input
              id="u-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="input input-bordered w-full rounded-xl bg-slate-50/60 focus:bg-white"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="u-email" className="block text-sm font-medium text-slate-700">
              Email
            </label>
            <input
              id="u-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="input input-bordered w-full rounded-xl bg-slate-50/60 focus:bg-white"
            />
          </div>

          <label className="flex items-center gap-3 p-3 rounded-xl border border-slate-200 cursor-pointer hover:bg-slate-50">
            <input
              type="checkbox"
              checked={isAdmin}
              onChange={(e) => setIsAdmin(e.target.checked)}
              className="checkbox checkbox-primary checkbox-sm"
            />
            <span className="text-sm font-medium text-slate-800">Admin privileges</span>
          </label>

          <button
            type="submit"
            disabled={saving}
            className="btn btn-primary w-full rounded-xl h-11 font-semibold"
          >
            {saving ? 'Saving...' : 'Update User'}
          </button>
        </form>
      </div>
    </div>
  );
}
