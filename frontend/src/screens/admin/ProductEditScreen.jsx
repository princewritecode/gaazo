import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import { FaArrowLeft } from 'react-icons/fa';
import Loader from '../../components/Loader';
import Message from '../../components/Message';
import api, { getErrorMessage } from '../../utils/api';

export default function ProductEditScreen() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    price: 0,
    image: '',
    brand: '',
    category: '',
    countInStock: 0,
    description: '',
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    const loadProduct = async () => {
      try {
        const { data } = await api.get(`/products/${id}`);
        if (active) {
          setForm({
            name: data.name || '',
            price: data.price ?? 0,
            image: data.image || '',
            brand: data.brand || '',
            category: data.category || '',
            countInStock: data.countInStock ?? 0,
            description: data.description || '',
          });
        }
      } catch (err) {
        if (active) setError(getErrorMessage(err));
      } finally {
        if (active) setLoading(false);
      }
    };
    loadProduct();
    return () => {
      active = false;
    };
  }, [id]);

  const handleUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('image', file);
    setUploading(true);
    setError('');
    try {
      const { data } = await api.post('/upload', formData);
      setForm((prev) => ({ ...prev, image: data.image }));
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      await api.put(`/products/${id}`, {
        ...form,
        price: Number(form.price),
        countInStock: Number(form.countInStock),
      });
      navigate('/admin/productlist');
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  const updateField = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  if (loading) return <Loader />;

  return (
    <div className="max-w-2xl mx-auto space-y-5">
      <Link
        to="/admin/productlist"
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-900"
      >
        <FaArrowLeft className="w-3 h-3" />
        <span>Back to Products</span>
      </Link>

      <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xs space-y-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Admin</p>
          <h1 className="font-display text-2xl font-bold text-slate-900">Edit Product</h1>
        </div>

        {error && <Message variant="error">{error}</Message>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="p-name" className="block text-sm font-medium text-slate-700">
              Product Name
            </label>
            <input
              id="p-name"
              type="text"
              required
              value={form.name}
              onChange={updateField('name')}
              className="input input-bordered w-full rounded-xl bg-slate-50/60 focus:bg-white"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="p-price" className="block text-sm font-medium text-slate-700">
                Price ($)
              </label>
              <input
                id="p-price"
                type="number"
                min="0"
                step="0.01"
                required
                value={form.price}
                onChange={updateField('price')}
                className="input input-bordered w-full rounded-xl bg-slate-50/60 focus:bg-white"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="p-stock" className="block text-sm font-medium text-slate-700">
                Count In Stock
              </label>
              <input
                id="p-stock"
                type="number"
                min="0"
                required
                value={form.countInStock}
                onChange={updateField('countInStock')}
                className="input input-bordered w-full rounded-xl bg-slate-50/60 focus:bg-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="p-brand" className="block text-sm font-medium text-slate-700">
                Brand
              </label>
              <input
                id="p-brand"
                type="text"
                required
                value={form.brand}
                onChange={updateField('brand')}
                className="input input-bordered w-full rounded-xl bg-slate-50/60 focus:bg-white"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="p-cat" className="block text-sm font-medium text-slate-700">
                Category
              </label>
              <input
                id="p-cat"
                type="text"
                required
                value={form.category}
                onChange={updateField('category')}
                className="input input-bordered w-full rounded-xl bg-slate-50/60 focus:bg-white"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="p-image" className="block text-sm font-medium text-slate-700">
              Product Image
            </label>
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
              {form.image && (
                <img
                  src={form.image}
                  alt={form.name || 'Preview'}
                  className="w-20 h-20 rounded-xl object-cover bg-slate-100 border border-slate-200 shrink-0"
                />
              )}
              <div className="flex-1 w-full space-y-2">
                <input
                  id="p-image"
                  type="text"
                  required
                  value={form.image}
                  onChange={updateField('image')}
                  className="input input-bordered w-full rounded-xl bg-slate-50/60 focus:bg-white"
                />
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={handleUpload}
                  disabled={uploading}
                  className="file-input file-input-bordered file-input-sm w-full rounded-xl"
                />
              </div>
            </div>
            {uploading && <span className="text-xs text-slate-500">Uploading image...</span>}
          </div>

          <div className="space-y-1.5">
            <label htmlFor="p-desc" className="block text-sm font-medium text-slate-700">
              Description
            </label>
            <textarea
              id="p-desc"
              rows={4}
              required
              value={form.description}
              onChange={updateField('description')}
              className="textarea textarea-bordered w-full rounded-xl bg-slate-50/60 focus:bg-white"
            />
          </div>

          <button
            type="submit"
            disabled={saving || uploading}
            className="btn btn-primary w-full rounded-xl h-11 font-semibold"
          >
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </form>
      </div>
    </div>
  );
}
