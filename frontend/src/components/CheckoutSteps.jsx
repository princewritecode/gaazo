import { Link } from 'react-router';
import { FaCheck } from 'react-icons/fa';

const STEPS = [
  { label: 'Sign In', path: '/login' },
  { label: 'Shipping', path: '/shipping' },
  { label: 'Payment', path: '/payment' },
  { label: 'Review & Place', path: '/placeorder' },
];

export default function CheckoutSteps({ currentStep }) {
  return (
    <nav aria-label="Checkout progress" className="max-w-2xl mx-auto mb-8">
      <ol className="flex items-center justify-between gap-2">
        {STEPS.map((step, index) => {
          const stepNumber = index + 1;
          const completed = stepNumber < currentStep;
          const current = stepNumber === currentStep;
          const active = completed || current;

          const pill = (
            <div className="flex items-center gap-2">
              <span
                className={`w-7 h-7 rounded-full text-xs font-bold flex items-center justify-center shrink-0 transition ${
                  completed
                    ? 'bg-emerald-600 text-white'
                    : current
                      ? 'bg-slate-900 text-white ring-4 ring-slate-900/10'
                      : 'bg-slate-200 text-slate-500'
                }`}
              >
                {completed ? <FaCheck className="w-3 h-3" /> : stepNumber}
              </span>
              <span
                className={`text-xs sm:text-sm font-medium hidden sm:inline ${
                  active ? 'text-slate-900' : 'text-slate-400'
                }`}
              >
                {step.label}
              </span>
            </div>
          );

          return (
            <li key={step.label} className="flex items-center flex-1 last:flex-none">
              {completed ? (
                <Link to={step.path} className="hover:opacity-80 transition">
                  {pill}
                </Link>
              ) : (
                pill
              )}
              {index < STEPS.length - 1 && (
                <div
                  className={`h-0.5 flex-1 mx-2 sm:mx-3 rounded-full ${
                    completed ? 'bg-emerald-500' : 'bg-slate-200'
                  }`}
                />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
