import React from 'react';
import ProductCard from './ProductCard';

const ProductList = ({ products, onEdit, onDelete, loading, error }) => {
  if (loading) {
    return <div className="loading">Загрузка товаров...</div>;
  }

  if (error) {
    return <div className="error">Ошибка: {error}</div>;
  }

  if (!products || products.length === 0) {
    return <div className="empty">Товары не найдены</div>;
  }

  return (
    <div className="product-list">
      {products.map(product => (
        <ProductCard
          key={product._id}
          product={product}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

export default ProductList;