export default function Loader({ className = 'py-20' }) {
  return (
    <div className={`flex flex-col justify-center items-center gap-3 ${className}`}>
      <span className="loading loading-spinner loading-md text-slate-900" aria-label="Loading" />
      <span className="text-xs font-medium text-slate-400 tracking-wide uppercase">Loading</span>
    </div>
  );
}
