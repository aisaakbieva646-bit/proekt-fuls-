import React from 'react';

const ProductCard = ({ product, onEdit, onDelete }) => {
  return (
    <div className="product-card">
      <div className="product-header">
        <h3>{product.title}</h3>
        <span className="product-price">{product.price.toLocaleString()} ₽</span>
      </div>
      
      <div className="product-info">
        <p><strong>Бренд:</strong> {product.brand}</p>
        <p><strong>Модель:</strong> {product.model}</p>
        <p><strong>Цвет:</strong> {product.color || 'Не указан'}</p>
        <p><strong>Хранилище:</strong> {product.storage || 'Не указано'}</p>
        <p><strong>В наличии:</strong> {product.quantity} шт.</p>
      </div>

      {product.specs && (
        <div className="product-specs">
          <h4>Характеристики:</h4>
          <ul>
            {product.specs.screen && <li>Экран: {product.specs.screen}</li>}
            {product.specs.camera && <li>Камера: {product.specs.camera}</li>}
            {product.specs.battery && <li>Батарея: {product.specs.battery}</li>}
            {product.specs.os && <li>ОС: {product.specs.os}</li>}
            {product.specs.cpu && <li>Процессор: {product.specs.cpu}</li>}
            {product.specs.ram && <li>RAM: {product.specs.ram}</li>}
          </ul>
        </div>
      )}

      {product.description && (
        <div className="product-description">
          <p>{product.description}</p>
        </div>
      )}

      <div className="product-actions">
        <button 
          className="btn btn-primary" 
          onClick={() => onEdit(product)}
        >
          Редактировать
        </button>
        <button 
          className="btn btn-danger" 
          onClick={() => onDelete(product._id)}
        >
          Удалить
        </button>
      </div>
    </div>
  );
};

export default ProductCard;