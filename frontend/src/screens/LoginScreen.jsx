import { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router';
import { FaBolt, FaLock, FaShieldAlt, FaTruck } from 'react-icons/fa';
import Message from '../components/Message';
import { useAuth } from '../hooks/useAuth';
import { getErrorMessage } from '../utils/api';

const HIGHLIGHTS = [
  {
    icon: FaShieldAlt,
    title: 'Verified Hardware',
    desc: 'Curated electronics tested for daily reliability.',
  },
  {
    icon: FaTruck,
    title: 'Complimentary Shipping',
    desc: 'Free express delivery on every order over $100.',
  },
  {
    icon: FaLock,
    title: 'Protected Checkout',
    desc: 'Server-verified pricing and real-time stock checks.',
  },
];

export default function LoginScreen() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirect = searchParams.get('redirect') || '/';
  const { userInfo, login, demoLogin } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [demoLoading, setDemoLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (userInfo) {
      navigate(redirect, { replace: true });
    }
  }, [userInfo, navigate, redirect]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await login(email, password);
      navigate(redirect, { replace: true });
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = async () => {
    setDemoLoading(true);
    setError('');
    try {
      await demoLogin();
      navigate(redirect, { replace: true });
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setDemoLoading(false);
    }
  };

  const isBusy = loading || demoLoading;

  return (
    <div className="max-w-5xl mx-auto py-4 sm:py-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden">
        <div className="lg:col-span-6 bg-slate-950 text-white p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-blue-600/25 blur-3xl"
          />
          <div className="relative space-y-6">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-medium text-slate-200">
              <FaBolt className="w-3 h-3 text-blue-400" />
              Members-Only Storefront
            </span>

            <div className="space-y-3">
              <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight leading-tight">
                Precision tech, curated for everyday craft.
              </h1>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Sign in to explore the catalog, check live inventory, leave verified reviews, and
                manage your orders.
              </p>
            </div>
          </div>

          <div className="relative space-y-4 mt-10 pt-8 border-t border-white/10">
            {HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex items-start gap-3.5">
                  <span className="w-8 h-8 rounded-lg bg-white/10 border border-white/10 flex items-center justify-center shrink-0 mt-0.5">
                    <Icon className="w-3.5 h-3.5 text-blue-400" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-white">{item.title}</p>
                    <p className="text-xs text-slate-400">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-6 p-8 sm:p-10 flex flex-col justify-center">
          <div className="max-w-sm w-full mx-auto space-y-6">
            <div className="space-y-1.5">
              <h2 className="font-display text-2xl font-bold text-slate-900">Welcome back</h2>
              <p className="text-sm text-slate-500">
                Sign in with your account or jump right in as a guest.
              </p>
            </div>

            {error && <Message variant="error">{error}</Message>}

            <button
              type="button"
              onClick={handleDemoLogin}
              disabled={isBusy}
              className="w-full flex items-center justify-between px-4 py-3 rounded-xl border border-blue-200 bg-blue-50/70 hover:bg-blue-50 text-slate-900 transition cursor-pointer disabled:opacity-60"
            >
              <span className="text-left">
                <span className="block text-sm font-semibold text-slate-900">
                  {demoLoading ? 'Signing in as Guest...' : 'Demo Sign In (Guest)'}
                </span>
                <span className="block text-xs text-slate-500">
                  One-click preview without registration
                </span>
              </span>
              <span className="px-2.5 py-1 rounded-full bg-blue-600 text-white text-[11px] font-semibold">
                Instant
              </span>
            </button>

            <div className="relative flex items-center">
              <div className="grow border-t border-slate-200" />
              <span className="mx-3 text-[11px] font-medium uppercase tracking-wider text-slate-400">
                or sign in with email
              </span>
              <div className="grow border-t border-slate-200" />
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label htmlFor="login-email" className="block text-sm font-medium text-slate-700">
                  Email address
                </label>
                <input
                  id="login-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="input input-bordered w-full bg-slate-50/60 focus:bg-white rounded-xl"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="login-password"
                  className="block text-sm font-medium text-slate-700"
                >
                  Password
                </label>
                <input
                  id="login-password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="input input-bordered w-full bg-slate-50/60 focus:bg-white rounded-xl"
                />
              </div>

              <button
                type="submit"
                disabled={isBusy}
                className="btn btn-primary w-full rounded-xl h-11 font-semibold"
              >
                {loading ? 'Signing in...' : 'Sign In'}
              </button>
            </form>

            <p className="text-sm text-center text-slate-500">
              New to Gaazo?{' '}
              <Link
                to={
                  redirect !== '/'
                    ? `/register?redirect=${encodeURIComponent(redirect)}`
                    : '/register'
                }
                className="font-semibold text-slate-900 hover:text-blue-600 transition-colors"
              >
                Create an account
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
