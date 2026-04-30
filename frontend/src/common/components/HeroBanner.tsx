import React from 'react';
import { Link } from 'react-router-dom';

export const HeroBanner: React.FC = () => {
  return (
    <div className="relative w-full h-96 bg-gradient-to-r from-orange-500 to-red-500 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full translate-x-1/2 translate-y-1/2"></div>
      </div>

      {/* Content */}
      <div className="relative h-full flex items-center justify-between px-8 max-w-7xl mx-auto">
        <div className="flex-1">
          <h1 className="text-5xl font-bold text-white mb-4">
            Welcome to eStore
          </h1>
          <p className="text-xl text-white mb-2">Your one-stop shop for premium electronics</p>
          <p className="text-lg text-white opacity-90 mb-8">Discover amazing deals on thousands of products</p>
          <Link
            to="/products"
            className="inline-block px-8 py-3 bg-white text-orange-600 font-bold rounded-lg hover:bg-gray-100 transition transform hover:scale-105"
          >
            Shop Now
          </Link>
        </div>

        {/* Banner Image/Icon */}
        <div className="hidden md:block flex-1 text-right">
          <div className="text-8xl">📦</div>
        </div>
      </div>

      {/* Promo Strip */}
      <div className="absolute bottom-0 left-0 right-0 bg-yellow-300 text-gray-800 text-center py-2 font-bold">
        🎉 FREE SHIPPING on orders over $50 | 30-Day Money Back Guarantee
      </div>
    </div>
  );
};

export default HeroBanner;
