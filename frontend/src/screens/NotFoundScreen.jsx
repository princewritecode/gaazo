import { Link } from 'react-router';

export default function NotFoundScreen() {
  return (
    <div className="bg-white border border-slate-200 rounded-3xl max-w-lg mx-auto text-center px-8 py-16 space-y-4 shadow-xs">
      <p className="font-mono text-sm font-semibold text-blue-600">ERROR 404</p>
      <h1 className="font-display text-4xl font-bold text-slate-900">Page not found</h1>
      <p className="text-sm text-slate-500">
        The page you are looking for does not exist or has been moved.
      </p>
      <div className="pt-2">
        <Link to="/" className="btn btn-primary rounded-xl px-6">
          Back to Home
        </Link>
      </div>
    </div>
  );
}
