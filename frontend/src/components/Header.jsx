import { useRef } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router';
import { FaSearch, FaShoppingCart, FaUser } from 'react-icons/fa';
import { useAuth } from '../hooks/useAuth';
import { useCart } from '../hooks/useCart';
import { formatPrice } from '../utils/format';

export default function Header() {
  const { userInfo, logout } = useAuth();
  const { totalQty, itemsPrice } = useCart();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const urlKeyword = searchParams.get('keyword') || '';
  const searchInputRef = useRef(null);

  const handleSearch = (e) => {
    e.preventDefault();
    const trimmed = searchInputRef.current?.value.trim() || '';
    navigate(trimmed ? `/?keyword=${encodeURIComponent(trimmed)}` : '/');
  };

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const initials = userInfo?.name
    ? userInfo.name
        .split(' ')
        .map((part) => part[0])
        .join('')
        .slice(0, 2)
        .toUpperCase()
    : '';

  return (
    <header className="sticky top-0 z-40 bg-white/85 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <div className="flex items-center gap-6 flex-1 min-w-0">
          <Link to="/" className="flex items-center gap-2.5 shrink-0 group">
            <span className="w-8 h-8 rounded-lg bg-slate-900 text-white flex items-center justify-center shadow-xs group-hover:bg-blue-600 transition-colors">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                className="w-4 h-4"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 3L4 14h7l-1 7 9-11h-7l1-7z" />
              </svg>
            </span>
            <span className="font-display text-xl font-extrabold tracking-tight text-slate-900">
              Gaazo
            </span>
          </Link>

          {userInfo && (
            <form onSubmit={handleSearch} className="hidden sm:flex items-center max-w-sm w-full">
              <div className="relative w-full">
                <FaSearch className="w-3.5 h-3.5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  key={urlKeyword}
                  ref={searchInputRef}
                  type="search"
                  defaultValue={urlKeyword}
                  placeholder="Search headphones, cameras, gear..."
                  aria-label="Search products"
                  className="w-full h-9 pl-9 pr-3 text-sm bg-slate-100/80 border border-slate-200 rounded-full text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-slate-400 focus:ring-2 focus:ring-slate-900/10 transition"
                />
              </div>
            </form>
          )}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {userInfo ? (
            <>
              <div className="dropdown dropdown-end">
                <div
                  tabIndex={0}
                  role="button"
                  aria-label="Cart"
                  className="btn btn-ghost btn-sm h-9 px-3 rounded-full hover:bg-slate-100 gap-2 text-slate-700"
                >
                  <div className="relative">
                    <FaShoppingCart className="w-4 h-4" />
                    {totalQty > 0 && (
                      <span className="absolute -top-2 -right-2.5 min-w-4 h-4 px-1 rounded-full bg-blue-600 text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                        {totalQty}
                      </span>
                    )}
                  </div>
                  <span className="hidden md:inline text-sm font-medium">Cart</span>
                </div>
                <div
                  tabIndex={0}
                  className="dropdown-content bg-white border border-slate-200 rounded-2xl z-20 mt-3 w-64 shadow-xl p-4 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-slate-900">
                      {totalQty} {totalQty === 1 ? 'Item' : 'Items'}
                    </span>
                    <span className="text-sm font-bold text-slate-900 tabular-nums">
                      {formatPrice(itemsPrice)}
                    </span>
                  </div>
                  <Link to="/cart" className="btn btn-primary btn-sm w-full rounded-xl">
                    View Cart
                  </Link>
                </div>
              </div>

              <div className="dropdown dropdown-end">
                <div
                  tabIndex={0}
                  role="button"
                  className="btn btn-ghost btn-sm h-9 pl-1.5 pr-3 rounded-full hover:bg-slate-100 gap-2 border border-slate-200/80"
                >
                  <span className="w-6 h-6 rounded-full bg-slate-900 text-white text-[11px] font-bold flex items-center justify-center">
                    {initials || <FaUser className="w-3 h-3" />}
                  </span>
                  <span className="hidden md:inline max-w-28 truncate text-sm font-medium text-slate-800">
                    {userInfo.name}
                  </span>
                </div>
                <ul
                  tabIndex={0}
                  className="menu menu-sm dropdown-content bg-white border border-slate-200 rounded-2xl z-20 mt-3 w-52 p-2 shadow-xl"
                >
                  <li className="px-3 py-1.5 border-b border-slate-100 mb-1 pointer-events-none">
                    <span className="text-xs font-medium text-slate-400 truncate p-0">
                      {userInfo.email}
                    </span>
                  </li>
                  <li>
                    <Link to="/profile" className="rounded-lg font-medium">
                      Profile &amp; Orders
                    </Link>
                  </li>
                  {userInfo.isAdmin && (
                    <>
                      <li className="menu-title text-[11px] uppercase tracking-wider text-slate-400 mt-1">
                        Admin
                      </li>
                      <li>
                        <Link to="/admin/productlist" className="rounded-lg">
                          Products
                        </Link>
                      </li>
                      <li>
                        <Link to="/admin/orderlist" className="rounded-lg">
                          Orders
                        </Link>
                      </li>
                      <li>
                        <Link to="/admin/userlist" className="rounded-lg">
                          Users
                        </Link>
                      </li>
                    </>
                  )}
                  <li className="mt-1 border-t border-slate-100 pt-1">
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="rounded-lg text-rose-600 hover:bg-rose-50 font-medium"
                    >
                      Sign Out
                    </button>
                  </li>
                </ul>
              </div>
            </>
          ) : (
            <Link
              to="/login"
              className="btn btn-primary btn-sm h-9 px-4 rounded-full gap-2 font-medium shadow-xs"
            >
              <FaUser className="w-3 h-3" />
              <span>Sign In</span>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
