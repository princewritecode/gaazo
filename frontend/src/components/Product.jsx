import React from 'react';
import { Link } from 'react-router';
import Rating from './Rating';
const Product = ({ product }) =>
{
    const productId = product._id || product.id;

    return (
        <div className="card bg-base-100 border border-base-300 shadow-sm hover:shadow-md transition-shadow duration-200">
            <figure className="h-48 bg-base-200 overflow-hidden">
                <Link to={`/product/${productId}`} className="w-full h-full">
                    <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                </Link>
            </figure>

            <div className="card-body p-4 gap-2">
                <Link to={`/product/${productId}`} className="hover:text-primary transition-colors">
                    <h2 className="card-title text-base font-semibold line-clamp-1">
                        {product.name}
                    </h2>
                </Link>

                {product.category && (
                    <span className="badge badge-ghost badge-sm w-fit">{product.category}</span>
                )}

                <div>
                    <Rating value={product.rating} text={`${product.numReviews} reviews`}></Rating>
                </div>

                <div className="card-actions justify-between items-center mt-2 pt-2 border-t border-base-200">
                    <span className="text-lg font-bold text-base-content">
                        ${product.price}
                    </span>
                    <Link to={`/product/${productId}`} className="btn btn-primary btn-sm">
                        View
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Product;