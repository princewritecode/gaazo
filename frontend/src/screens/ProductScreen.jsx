import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import { FaArrowLeft, FaShoppingBag, FaTruck } from 'react-icons/fa';
import Loader from '../components/Loader';
import Message from '../components/Message';
import Rating from '../components/Rating';
import { useAuth } from '../hooks/useAuth';
import { useCart } from '../hooks/useCart';
import api, { getErrorMessage } from '../utils/api';
import { formatDate, formatPrice } from '../utils/format';

export default function ProductScreen() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { userInfo } = useAuth();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [qty, setQty] = useState(1);
  const [reloadTick, setReloadTick] = useState(0);

  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [reviewLoading, setReviewLoading] = useState(false);
  const [reviewError, setReviewError] = useState('');
  const [reviewSuccess, setReviewSuccess] = useState('');

  useEffect(() => {
    let active = true;
    const loadProduct = async () => {
      setLoading(true);
      setError('');
      try {
        const { data } = await api.get(`/products/${id}`);
        if (active) setProduct(data);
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
  }, [id, reloadTick]);

  const handleAddToCart = () => {
    addToCart(product, qty);
    navigate('/cart');
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    setReviewLoading(true);
    setReviewError('');
    setReviewSuccess('');
    try {
      await api.post(`/products/${id}/reviews`, { rating, comment });
      setComment('');
      setRating(5);
      setReviewSuccess('Review submitted');
      setReloadTick((t) => t + 1);
    } catch (err) {
      setReviewError(getErrorMessage(err));
    } finally {
      setReviewLoading(false);
    }
  };

  if (loading) return <Loader />;

  if (error || !product) {
    return (
      <div className="space-y-4">
        <Link to="/" className="btn btn-ghost btn-sm rounded-xl gap-2">
          <FaArrowLeft className="w-3 h-3" />
          <span>Back to Products</span>
        </Link>
        <Message variant="error">{error || 'Product not found'}</Message>
      </div>
    );
  }

  return (
    <div className="space-y-12">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors"
      >
        <FaArrowLeft className="w-3 h-3" />
        <span>Back to Products</span>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xs">
        <div className="lg:col-span-6 flex items-center justify-center bg-slate-100 rounded-2xl p-6 min-h-80">
          <img
            src={product.image}
            alt={product.name}
            className="max-h-96 w-full object-contain rounded-xl"
          />
        </div>

        <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold">
                {product.category}
              </span>
              <span className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-medium">
                {product.brand}
              </span>
            </div>

            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
              {product.name}
            </h1>

            <Rating value={product.rating} text={`${product.numReviews} reviews`} />

            <div className="pt-2 flex items-baseline gap-3">
              <span className="font-display text-3xl font-bold text-slate-900 tabular-nums">
                {formatPrice(product.price)}
              </span>
              {product.price > 100 && (
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700">
                  <FaTruck className="w-3 h-3" />
                  Free shipping
                </span>
              )}
            </div>

            <p className="text-slate-600 leading-relaxed text-sm sm:text-base border-t border-slate-100 pt-4">
              {product.description}
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-5 space-y-4">
            <div className="flex justify-between items-center text-sm">
              <span className="font-medium text-slate-600">Availability</span>
              <span
                className={`inline-flex items-center gap-1.5 font-semibold ${
                  product.countInStock > 0 ? 'text-emerald-700' : 'text-rose-600'
                }`}
              >
                <span
                  className={`w-2 h-2 rounded-full ${
                    product.countInStock > 0 ? 'bg-emerald-500' : 'bg-rose-500'
                  }`}
                />
                {product.countInStock > 0 ? `${product.countInStock} in stock` : 'Out of stock'}
              </span>
            </div>

            {product.countInStock > 0 && (
              <div className="flex justify-between items-center text-sm">
                <label htmlFor="qty-select" className="font-medium text-slate-600">
                  Quantity
                </label>
                <select
                  id="qty-select"
                  value={qty}
                  onChange={(e) => setQty(Number(e.target.value))}
                  className="select select-bordered select-sm w-24 bg-white rounded-xl"
                >
                  {Array.from({ length: Math.min(product.countInStock, 10) }, (_, i) => i + 1).map(
                    (num) => (
                      <option key={num} value={num}>
                        {num}
                      </option>
                    )
                  )}
                </select>
              </div>
            )}

            <button
              type="button"
              onClick={handleAddToCart}
              disabled={product.countInStock === 0}
              className="btn btn-primary w-full rounded-xl h-11 gap-2 font-semibold"
            >
              <FaShoppingBag className="w-4 h-4" />
              <span>{product.countInStock === 0 ? 'Out of Stock' : 'Add to Cart'}</span>
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-4">
          <h2 className="font-display text-xl font-bold text-slate-900">Customer Reviews</h2>
          {product.reviews.length === 0 ? (
            <Message variant="info">No reviews yet. Be the first to share feedback.</Message>
          ) : (
            <div className="space-y-3">
              {product.reviews.map((review) => (
                <div
                  key={review._id}
                  className="bg-white border border-slate-200 rounded-2xl p-5 space-y-2.5"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <span className="w-7 h-7 rounded-full bg-slate-900 text-white text-xs font-bold flex items-center justify-center">
                        {review.name?.[0]?.toUpperCase() || 'U'}
                      </span>
                      <span className="font-semibold text-sm text-slate-900">{review.name}</span>
                    </div>
                    <span className="text-xs text-slate-400">{formatDate(review.createdAt)}</span>
                  </div>
                  <Rating value={review.rating} />
                  <p className="text-sm text-slate-600 leading-relaxed">{review.comment}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-5 space-y-4">
          <h2 className="font-display text-xl font-bold text-slate-900">Write a Review</h2>
          {!userInfo ? (
            <Message variant="info">
              Please{' '}
              <Link
                to={`/login?redirect=/product/${product._id}`}
                className="underline font-semibold"
              >
                sign in
              </Link>{' '}
              to leave a review.
            </Message>
          ) : (
            <form
              onSubmit={handleReviewSubmit}
              className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4"
            >
              {reviewError && <Message variant="error">{reviewError}</Message>}
              {reviewSuccess && <Message variant="success">{reviewSuccess}</Message>}

              <div className="space-y-1.5">
                <label htmlFor="review-rating" className="block text-sm font-medium text-slate-700">
                  Rating
                </label>
                <select
                  id="review-rating"
                  value={rating}
                  onChange={(e) => setRating(Number(e.target.value))}
                  className="select select-bordered w-full rounded-xl bg-slate-50/60"
                >
                  <option value={5}>5 - Excellent</option>
                  <option value={4}>4 - Very Good</option>
                  <option value={3}>3 - Good</option>
                  <option value={2}>2 - Fair</option>
                  <option value={1}>1 - Poor</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="review-comment"
                  className="block text-sm font-medium text-slate-700"
                >
                  Comment
                </label>
                <textarea
                  id="review-comment"
                  rows={3}
                  required
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Share your thoughts on this product..."
                  className="textarea textarea-bordered w-full rounded-xl bg-slate-50/60 focus:bg-white"
                />
              </div>

              <button
                type="submit"
                disabled={reviewLoading}
                className="btn btn-primary w-full rounded-xl"
              >
                {reviewLoading ? 'Submitting...' : 'Submit Review'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
