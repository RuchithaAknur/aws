import React from 'react';
import { MainLayout } from '../../../common/layouts/MainLayout';
import ProductCard from '../components/ProductCard';
import { mockProducts } from '../data/mockProducts';

export const ProductsPage: React.FC = () => {
  return (
    <MainLayout>
      <h1 className="text-3xl font-bold mb-8">Products</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </MainLayout>
  );
};

export default ProductsPage;
