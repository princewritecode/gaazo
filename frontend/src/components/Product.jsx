import { Link } from 'react-router';
import { FaArrowRight } from 'react-icons/fa';
import Rating from './Rating';
import { formatPrice } from '../utils/format';

export default function Product({ product }) {
  const productId = product._id;

  return (
    <article className="group bg-white border border-slate-200/90 rounded-2xl overflow-hidden shadow-xs hover:shadow-lg hover:border-slate-300 hover:-translate-y-0.5 transition-all duration-200 flex flex-col">
      <Link
        to={`/product/${productId}`}
        className="relative block aspect-4/3 bg-slate-100 overflow-hidden"
      >
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {product.countInStock === 0 && (
          <span className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-rose-600 text-white shadow-xs">
            Out of stock
          </span>
        )}
      </Link>

      <div className="p-4 flex flex-col grow justify-between gap-3">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            {product.category && (
              <span className="text-[11px] font-semibold uppercase tracking-wider text-blue-600">
                {product.category}
              </span>
            )}
            {product.brand && (
              <span className="text-[11px] font-medium text-slate-400">{product.brand}</span>
            )}
          </div>

          <Link to={`/product/${productId}`} className="block">
            <h3 className="font-display text-base font-bold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-1">
              {product.name}
            </h3>
          </Link>

          <Rating value={product.rating} text={`${product.numReviews} reviews`} />
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-slate-100">
          <span className="font-display text-lg font-bold text-slate-900 tabular-nums">
            {formatPrice(product.price)}
          </span>
          <Link
            to={`/product/${productId}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-xl bg-slate-900 text-white hover:bg-blue-600 transition-colors"
          >
            <span>View</span>
            <FaArrowRight className="w-2.5 h-2.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
