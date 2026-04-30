import React from 'react';
import { Link } from 'react-router-dom';
import { MainLayout } from '../common/layouts/MainLayout';
import { HeroBanner } from '../common/components/HeroBanner';

export const HomePage: React.FC = () => {
  return (
    <MainLayout>
      <HeroBanner />

      {/* Featured Categories */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold mb-8">Shop by Category</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-gradient-to-br from-blue-400 to-blue-600 text-white rounded-lg p-8 hover:shadow-xl transition cursor-pointer">
            <div className="text-5xl mb-4">💻</div>
            <h3 className="text-2xl font-bold mb-2">Electronics</h3>
            <p>Latest gadgets and devices</p>
          </div>
          <div className="bg-gradient-to-br from-purple-400 to-purple-600 text-white rounded-lg p-8 hover:shadow-xl transition cursor-pointer">
            <div className="text-5xl mb-4">🎮</div>
            <h3 className="text-2xl font-bold mb-2">Gaming</h3>
            <p>Gaming gear and accessories</p>
          </div>
          <div className="bg-gradient-to-br from-green-400 to-green-600 text-white rounded-lg p-8 hover:shadow-xl transition cursor-pointer">
            <div className="text-5xl mb-4">📱</div>
            <h3 className="text-2xl font-bold mb-2">Accessories</h3>
            <p>Phone and tablet accessories</p>
          </div>
        </div>

        {/* Promotions */}
        <div className="bg-red-50 border-2 border-red-200 rounded-lg p-8 mb-12">
          <h3 className="text-2xl font-bold text-red-600 mb-2">🔥 LIMITED TIME DEALS</h3>
          <p className="text-gray-700 mb-4">Save up to 50% on selected items this week!</p>
          <Link
            to="/products"
            className="inline-block px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition font-semibold"
          >
            View Deals
          </Link>
        </div>

        {/* Why Choose Us */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <div className="text-center">
            <div className="text-4xl mb-2">🚚</div>
            <h4 className="font-bold mb-1">Free Shipping</h4>
            <p className="text-gray-600 text-sm">On orders over $50</p>
          </div>
          <div className="text-center">
            <div className="text-4xl mb-2">💯</div>
            <h4 className="font-bold mb-1">30-Day Returns</h4>
            <p className="text-gray-600 text-sm">Money-back guarantee</p>
          </div>
          <div className="text-center">
            <div className="text-4xl mb-2">🔒</div>
            <h4 className="font-bold mb-1">Secure Payment</h4>
            <p className="text-gray-600 text-sm">100% secure checkout</p>
          </div>
          <div className="text-center">
            <div className="text-4xl mb-2">⭐</div>
            <h4 className="font-bold mb-1">24/7 Support</h4>
            <p className="text-gray-600 text-sm">Expert customer service</p>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center bg-blue-50 rounded-lg p-8">
          <h3 className="text-2xl font-bold mb-4">Ready to start shopping?</h3>
          <Link
            to="/products"
            className="inline-block px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-bold text-lg"
          >
            Browse All Products
          </Link>
        </div>
      </div>
    </MainLayout>
  );
};

export default HomePage;
