import React from 'react';
import { useParams, Link } from 'react-router';
import products from '../products'; // Adjust path if needed

const ProductCard = () =>
{
    const { id } = useParams();
    const product = products.find((p) => String(p._id || p.id) === String(id));

    if (!product)
    {
        return (
            <div className="container mx-auto px-4 py-8">
                <Link to="/" className="btn btn-ghost mb-4">
                    &larr; Go Back
                </Link>
                <div className="alert alert-error">
                    <span>Product not found.</span>
                </div>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <Link to="/" className="btn btn-ghost mb-6">
                &larr; Back to Products
            </Link>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-base-100 p-6 rounded-box shadow-lg">
                {/* Product Image */}
                <div className="flex items-center justify-center bg-base-200 rounded-box p-4">
                    <img
                        src={product.image}
                        alt={product.name}
                        className="max-h-96 object-contain rounded-lg"
                    />
                </div>

                {/* Product Details */}
                <div className="flex flex-col justify-between space-y-4">
                    <div>
                        <h1 className="text-3xl font-bold text-base-content">{product.name}</h1>
                        <p className="text-sm text-base-content/70 mt-1">
                            Brand: <span className="font-semibold">{product.brand}</span> | Category:{' '}
                            <span className="font-semibold">{product.category}</span>
                        </p>

                        <div className="divider"></div>

                        <p className="text-2xl font-bold text-primary">${product.price}</p>

                        {product.rating !== undefined && (
                            <p className="text-sm mt-2">
                                Rating: <span className="font-semibold">{product.rating} / 5</span> ({product.numReviews} reviews)
                            </p>
                        )}

                        <p className="mt-4 text-base-content/90 leading-relaxed">
                            {product.description}
                        </p>
                    </div>

                    {/* Stock & Action */}
                    <div className="card bg-base-200 p-4 space-y-3">
                        <div className="flex justify-between items-center">
                            <span className="font-medium">Status:</span>
                            <span
                                className={`badge ${product.countInStock > 0 ? 'badge-success' : 'badge-error'
                                    }`}
                            >
                                {product.countInStock > 0 ? 'In Stock' : 'Out of Stock'}
                            </span>
                        </div>

                        <button
                            className="btn btn-primary w-full"
                            disabled={product.countInStock === 0}
                        >
                            Add to Cart
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;