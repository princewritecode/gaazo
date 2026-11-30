import { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router';
import { FaEdit, FaPlus, FaTrash } from 'react-icons/fa';
import Loader from '../../components/Loader';
import Message from '../../components/Message';
import api, { getErrorMessage } from '../../utils/api';
import { formatPrice } from '../../utils/format';

export default function ProductListScreen() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const pageNumber = Number(searchParams.get('page')) || 1;

  const [data, setData] = useState({ products: [], page: 1, pages: 1 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [busyId, setBusyId] = useState('');
  const [reloadTick, setReloadTick] = useState(0);

  useEffect(() => {
    let active = true;
    const loadProducts = async () => {
      setLoading(true);
      setError('');
      try {
        const res = await api.get('/products', { params: { pageNumber, pageSize: 10 } });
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
  }, [pageNumber, reloadTick]);

  const handleCreate = async () => {
    setBusyId('create');
    setError('');
    try {
      const res = await api.post('/products', {});
      navigate(`/admin/product/${res.data._id}/edit`);
    } catch (err) {
      setError(getErrorMessage(err));
      setBusyId('');
    }
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete "${name}"?`)) return;
    setBusyId(id);
    setError('');
    try {
      await api.delete(`/products/${id}`);
      setReloadTick((t) => t + 1);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setBusyId('');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Admin</p>
          <h1 className="font-display text-2xl font-bold text-slate-900">Products</h1>
        </div>
        <button
          type="button"
          onClick={handleCreate}
          disabled={busyId === 'create'}
          className="btn btn-primary btn-sm h-10 px-4 rounded-xl gap-2"
        >
          <FaPlus className="w-3 h-3" />
          <span>{busyId === 'create' ? 'Creating...' : 'Create Product'}</span>
        </button>
      </div>

      {error && <Message variant="error">{error}</Message>}

      {loading ? (
        <Loader />
      ) : (
        <>
          <div className="overflow-x-auto bg-white border border-slate-200 rounded-2xl shadow-xs">
            <table className="table">
              <thead>
                <tr className="text-xs uppercase tracking-wider text-slate-400 border-slate-200">
                  <th>ID</th>
                  <th>Product</th>
                  <th>Price</th>
                  <th>Category</th>
                  <th>Brand</th>
                  <th>Stock</th>
                  <th />
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {data.products.map((product) => (
                  <tr key={product._id} className="hover:bg-slate-50/70">
                    <td className="font-mono text-xs text-slate-500">{product._id.slice(-8)}</td>
                    <td className="font-medium text-slate-900">{product.name}</td>
                    <td className="font-semibold tabular-nums">{formatPrice(product.price)}</td>
                    <td>
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-700">
                        {product.category}
                      </span>
                    </td>
                    <td className="text-sm text-slate-600">{product.brand}</td>
                    <td className="tabular-nums text-sm">{product.countInStock}</td>
                    <td>
                      <div className="flex items-center justify-end gap-1">
                        <Link
                          to={`/admin/product/${product._id}/edit`}
                          className="btn btn-ghost btn-xs btn-square rounded-lg text-slate-600"
                          aria-label={`Edit ${product.name}`}
                        >
                          <FaEdit />
                        </Link>
                        <button
                          type="button"
                          onClick={() => handleDelete(product._id, product.name)}
                          disabled={busyId === product._id}
                          className="btn btn-ghost btn-xs btn-square rounded-lg text-rose-600 hover:bg-rose-50"
                          aria-label={`Delete ${product.name}`}
                        >
                          <FaTrash />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {data.pages > 1 && (
            <div className="flex justify-center">
              <div className="inline-flex items-center gap-1.5 bg-white p-1.5 rounded-2xl border border-slate-200 shadow-xs">
                {Array.from({ length: data.pages }, (_, i) => i + 1).map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setSearchParams({ page: String(p) })}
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
