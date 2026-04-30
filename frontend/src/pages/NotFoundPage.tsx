import React from 'react';
import { Link } from 'react-router-dom';
import { MainLayout } from '../common/layouts/MainLayout';

export const NotFoundPage: React.FC = () => {
  return (
    <MainLayout>
      <div className="text-center py-16">
        <h1 className="text-6xl font-bold mb-4">404</h1>
        <p className="text-2xl text-gray-600 mb-8">Page Not Found</p>
        <Link to="/" className="inline-block px-8 py-3 bg-blue-600 text-white rounded-lg">
          Go Home
        </Link>
      </div>
    </MainLayout>
  );
};

export default NotFoundPage;
