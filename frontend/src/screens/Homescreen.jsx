import React from 'react';
import products from '../products'; // Adjust path to your products file if needed
import Product from '../components/Product'; // Adjust path to your Product component if needed
import { Link } from 'react-router';
const HomeScreen = () =>
{
    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-2xl font-bold mb-6 text-base-content">
                Latest Products
            </h1>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {products.map((product) => (
                    <Product key={product._id || product.id} product={product} />
                ))}
            </div>

        </div>
    );
};

export default HomeScreen;