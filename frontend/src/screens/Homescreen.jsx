import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router';
import { FaSearch } from 'react-icons/fa';
import Product from '../components/Product';
import Message from '../components/Message';
import api, { getErrorMessage } from '../utils/api';

function ProductSkeletonGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {Array.from({ length: 8 }, (_, idx) => (
        <div
          key={idx}
          className="bg-white border border-slate-200 rounded-2xl p-4 space-y-4 animate-pulse"
        >
          <div className="h-48 rounded-xl bg-slate-200/80" />
          <div className="h-4 w-1/3 rounded bg-slate-200" />
          <div className="h-5 w-4/5 rounded bg-slate-200" />
          <div className="h-4 w-1/2 rounded bg-slate-200" />
          <div className="flex justify-between items-center pt-2">
            <div className="h-6 w-20 rounded bg-slate-200" />
            <div className="h-8 w-16 rounded-lg bg-slate-200" />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function HomeScreen() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const keyword = searchParams.get('keyword') || '';
  const category = searchParams.get('category') || 'All';
  const sort = searchParams.get('sort') || 'newest';
  const pageNumber = Number(searchParams.get('page')) || 1;
  const mobileSearchRef = useRef(null);

  const [data, setData] = useState({
    products: [],
    page: 1,
    pages: 1,
    total: 0,
    categories: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    const loadProducts = async () => {
      setLoading(true);
      setError('');
      try {
        const res = await api.get('/products', {
          params: { keyword, category, sort, pageNumber },
        });
        if (active) setData(res.data);
      } catch (err) {
        if (active) setError(getErrorMessage(err));
      } finally {
        if (active) setLoading(false);
      }
    };
    loadProducts();
    return () => {
      active = false;
    };
  }, [keyword, category, sort, pageNumber]);

  const updateFilter = (updates) => {
    const next = new URLSearchParams(searchParams);
    Object.entries(updates).forEach(([k, v]) => {
      if (!v || v === 'All' || (k === 'page' && v === 1)) {
        next.delete(k);
      } else {
        next.set(k, String(v));
      }
    });
    setSearchParams(next);
  };

  const handleMobileSearch = (e) => {
    e.preventDefault();
    const trimmed = mobileSearchRef.current?.value.trim() || '';
    navigate(trimmed ? `/?keyword=${encodeURIComponent(trimmed)}` : '/');
  };

  return (
    <div className="space-y-8">
      {!keyword && pageNumber === 1 && (
        <section className="relative overflow-hidden rounded-3xl bg-slate-950 text-white px-6 py-8 sm:px-10 sm:py-10 shadow-sm">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-20 w-72 h-72 rounded-full bg-blue-600/25 blur-3xl"
          />
          <div className="relative flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2.5 max-w-xl">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-white/10 border border-white/15 text-xs font-medium text-blue-300">
                Curated Collection
              </span>
              <h1 className="font-display text-2xl sm:text-4xl font-bold tracking-tight">
                Hardware designed to perform.
              </h1>
              <p className="text-sm text-slate-300">
                Audio, mobile, imaging, and gaming essentials with free express shipping over $100.
              </p>
            </div>
            {!loading && !error && (
              <div className="flex items-center gap-6 shrink-0 border-t md:border-t-0 md:border-l border-white/10 pt-4 md:pt-0 md:pl-6">
                <div>
                  <p className="font-display text-2xl font-bold tabular-nums">{data.total}</p>
                  <p className="text-xs text-slate-400">Available Items</p>
                </div>
                <div>
                  <p className="font-display text-2xl font-bold">24h</p>
                  <p className="text-xs text-slate-400">Fast Dispatch</p>
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      <form onSubmit={handleMobileSearch} className="sm:hidden">
        <div className="relative">
          <FaSearch className="w-3.5 h-3.5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            key={keyword}
            ref={mobileSearchRef}
            type="search"
            defaultValue={keyword}
            placeholder="Search products..."
            aria-label="Search products"
            className="w-full h-10 pl-9 pr-4 text-sm bg-white border border-slate-200 rounded-xl"
          />
        </div>
      </form>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
            {keyword ? `Search: "${keyword}"` : 'Latest Products'}
          </h2>
          {!loading && !error && (
            <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-slate-200/70 text-slate-600 tabular-nums">
              {data.products.length} of {data.total}
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {keyword && (
            <Link to="/" className="btn btn-ghost btn-sm rounded-xl text-slate-600">
              Clear Search
            </Link>
          )}
          <select
            value={sort}
            onChange={(e) => updateFilter({ sort: e.target.value, page: 1 })}
            aria-label="Sort products"
            className="select select-bordered select-sm bg-white rounded-xl border-slate-200 font-medium"
          >
            <option value="newest">Sort: Newest</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>
      </div>

      {data.categories.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {['All', ...data.categories].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => updateFilter({ category: cat, page: 1 })}
              className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium transition cursor-pointer ${
                category === cat
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-300 hover:text-slate-900'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      {loading ? (
        <ProductSkeletonGrid />
      ) : error ? (
        <Message variant="error">{error}</Message>
      ) : data.products.length === 0 ? (
        <Message variant="info">
          No products matched your filter.{' '}
          <Link to="/" className="underline font-semibold">
            Reset filters
          </Link>
        </Message>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {data.products.map((product) => (
              <Product key={product._id} product={product} />
            ))}
          </div>

          {data.pages > 1 && (
            <div className="flex justify-center pt-4">
              <div className="inline-flex items-center gap-1.5 bg-white p-1.5 rounded-2xl border border-slate-200 shadow-xs">
                {Array.from({ length: data.pages }, (_, i) => i + 1).map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => updateFilter({ page: p })}
                    className={`w-8 h-8 rounded-xl text-sm font-semibold transition cursor-pointer ${
                      p === data.page
                        ? 'bg-slate-900 text-white'
                        : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
