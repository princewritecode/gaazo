import { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router';
import { FaBolt, FaCheckCircle } from 'react-icons/fa';
import Message from '../components/Message';
import { useAuth } from '../hooks/useAuth';
import { getErrorMessage } from '../utils/api';

const PERKS = [
  'Save shipping details for fast checkout',
  'Track payment and delivery milestones live',
  'Publish verified product ratings and reviews',
];

export default function RegisterScreen() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirect = searchParams.get('redirect') || '/';
  const { userInfo, register } = useAuth();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (userInfo) {
      navigate(redirect, { replace: true });
    }
  }, [userInfo, navigate, redirect]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);
    setError('');
    try {
      await register(name, email, password);
      navigate(redirect, { replace: true });
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto py-4 sm:py-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden">
        <div className="lg:col-span-5 bg-slate-950 text-white p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-blue-600/25 blur-3xl"
          />
          <div className="relative space-y-5">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-medium text-slate-200">
              <FaBolt className="w-3 h-3 text-blue-400" />
              Create Your Account
            </span>
            <h1 className="font-display text-3xl font-bold tracking-tight leading-tight">
              Join Gaazo in under a minute.
            </h1>
            <p className="text-sm text-slate-300 leading-relaxed">
              Get full access to our curated hardware catalog, order tracking, and member reviews.
            </p>
          </div>

          <ul className="relative space-y-3 mt-10 pt-8 border-t border-white/10">
            {PERKS.map((perk) => (
              <li key={perk} className="flex items-center gap-3 text-sm text-slate-200">
                <FaCheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{perk}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-7 p-8 sm:p-10 flex flex-col justify-center">
          <div className="max-w-sm w-full mx-auto space-y-5">
            <div className="space-y-1">
              <h2 className="font-display text-2xl font-bold text-slate-900">Create Account</h2>
              <p className="text-sm text-slate-500">Fill in your details below to get started.</p>
            </div>

            {error && <Message variant="error">{error}</Message>}

            <form onSubmit={handleSubmit} className="space-y-3.5">
              <div className="space-y-1">
                <label htmlFor="reg-name" className="block text-sm font-medium text-slate-700">
                  Full Name
                </label>
                <input
                  id="reg-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Rivera"
                  className="input input-bordered w-full bg-slate-50/60 focus:bg-white rounded-xl"
                />
              </div>

              <div className="space-y-1">
                <label htmlFor="reg-email" className="block text-sm font-medium text-slate-700">
                  Email address
                </label>
                <input
                  id="reg-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="input input-bordered w-full bg-slate-50/60 focus:bg-white rounded-xl"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label
                    htmlFor="reg-password"
                    className="block text-sm font-medium text-slate-700"
                  >
                    Password
                  </label>
                  <input
                    id="reg-password"
                    type="password"
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Min 6 chars"
                    className="input input-bordered w-full bg-slate-50/60 focus:bg-white rounded-xl"
                  />
                </div>

                <div className="space-y-1">
                  <label htmlFor="reg-confirm" className="block text-sm font-medium text-slate-700">
                    Confirm
                  </label>
                  <input
                    id="reg-confirm"
                    type="password"
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Repeat"
                    className="input input-bordered w-full bg-slate-50/60 focus:bg-white rounded-xl"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn btn-primary w-full rounded-xl h-11 font-semibold mt-2"
              >
                {loading ? 'Creating account...' : 'Create Account'}
              </button>
            </form>

            <p className="text-sm text-center text-slate-500">
              Already have an account?{' '}
              <Link
                to={
                  redirect !== '/' ? `/login?redirect=${encodeURIComponent(redirect)}` : '/login'
                }
                className="font-semibold text-slate-900 hover:text-blue-600 transition-colors"
              >
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
