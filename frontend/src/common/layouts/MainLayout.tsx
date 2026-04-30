import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import type { RootState } from '../../app/store';

interface LayoutProps {
  children: React.ReactNode;
}

export const MainLayout: React.FC<LayoutProps> = ({ children }) => {
  const cartItems = useSelector((state: RootState) => state.cart.items);
  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Navbar */}
      <header className="bg-gradient-to-r from-blue-600 to-blue-800 text-white shadow-lg sticky top-0 z-50">
        <nav className="max-w-7xl mx-auto flex justify-between items-center px-4 py-4">
          {/* Logo */}
          <Link to="/" className="text-3xl font-bold flex items-center gap-2">
            <span className="text-orange-400">🛒</span>
            eStore
          </Link>

          {/* Nav Links */}
          <div className="hidden md:flex gap-8">
            <Link to="/" className="hover:text-orange-300 transition font-semibold">
              Home
            </Link>
            <Link to="/products" className="hover:text-orange-300 transition font-semibold">
              Products
            </Link>
            <a href="#" className="hover:text-orange-300 transition font-semibold">
              Deals
            </a>
            <a href="#" className="hover:text-orange-300 transition font-semibold">
              Support
            </a>
          </div>

          {/* Cart */}
          <Link
            to="/cart"
            className="flex items-center gap-2 px-4 py-2 bg-orange-500 rounded-lg hover:bg-orange-600 transition font-semibold relative"
          >
            <span className="text-xl">🛒</span>
            <span>Cart</span>
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">
                {cartCount}
              </span>
            )}
          </Link>
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-lg font-bold mb-4">About eStore</h3>
              <p className="text-gray-400 text-sm">Your trusted online electronics retailer</p>
            </div>
            <div>
              <h3 className="text-lg font-bold mb-4">Quick Links</h3>
              <ul className="text-gray-400 text-sm space-y-2">
                <li><a href="#" className="hover:text-white transition">About Us</a></li>
                <li><a href="#" className="hover:text-white transition">Contact</a></li>
                <li><a href="#" className="hover:text-white transition">Blog</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-bold mb-4">Support</h3>
              <ul className="text-gray-400 text-sm space-y-2">
                <li><a href="#" className="hover:text-white transition">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition">Shipping Info</a></li>
                <li><a href="#" className="hover:text-white transition">Returns</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-bold mb-4">Contact</h3>
              <p className="text-gray-400 text-sm">📧 support@estore.com</p>
              <p className="text-gray-400 text-sm">📞 1-800-ESTORE</p>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-4 text-center text-gray-400">
            <p>&copy; 2025 eStore. All rights reserved. | <a href="#" className="hover:text-white">Privacy</a> | <a href="#" className="hover:text-white">Terms</a></p>
          </div>
        </div>
      </footer>
    </div>
  );
};

