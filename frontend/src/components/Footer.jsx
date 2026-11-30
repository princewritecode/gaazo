const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200/80 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-slate-500">
        <div className="flex items-center gap-2">
          <span className="font-display font-bold text-slate-900">Gaazo</span>
          <span className="text-slate-300">&bull;</span>
          <span>Curated electronics &amp; everyday hardware</span>
        </div>
        <p className="text-xs">&copy; {CURRENT_YEAR} Gaazo. All rights reserved.</p>
      </div>
    </footer>
  );
}
