const VARIANT_CLASSES = {
  info: 'bg-sky-50 border-sky-200 text-sky-900',
  success: 'bg-emerald-50 border-emerald-200 text-emerald-900',
  warning: 'bg-amber-50 border-amber-200 text-amber-900',
  error: 'bg-rose-50 border-rose-200 text-rose-900',
};

export default function Message({ variant = 'info', children, className = '' }) {
  const style = VARIANT_CLASSES[variant] || VARIANT_CLASSES.info;
  return (
    <div
      role="alert"
      className={`rounded-xl border px-4 py-3 text-sm font-medium ${style} ${className}`}
    >
      {children}
    </div>
  );
}
