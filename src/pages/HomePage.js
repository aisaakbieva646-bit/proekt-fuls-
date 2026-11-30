import React, { useState, useEffect } from 'react';
import ProductList from '../components/ProductList';
import ProductForm from '../components/ProductForm';
import { productApi } from '../services/api';

const HomePage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  // Загрузка товаров
  const loadProducts = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await productApi.getAllProducts();
      setProducts(data);
    } catch (err) {
      setError(err.message || 'Ошибка при загрузке товаров');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  // Создание товара
  const handleCreate = async (productData) => {
    try {
      await productApi.createProduct(productData);
      setShowForm(false);
      loadProducts();
    } catch (err) {
      setError(err.message || 'Ошибка при создании товара');
    }
  };

  // Обновление товара
  const handleUpdate = async (productData) => {
    try {
      await productApi.updateProduct(editingProduct._id, productData);
      setEditingProduct(null);
      setShowForm(false);
      loadProducts();
    } catch (err) {
      setError(err.message || 'Ошибка при обновлении товара');
    }
  };

  // Удаление товара
  const handleDelete = async (id) => {
    if (window.confirm('Вы уверены, что хотите удалить этот товар?')) {
      try {
        await productApi.deleteProduct(id);
        loadProducts();
      } catch (err) {
        setError(err.message || 'Ошибка при удалении товара');
      }
    }
  };

  // Редактирование товара
  const handleEdit = (product) => {
    setEditingProduct(product);
    setShowForm(true);
  };

  // Отмена формы
  const handleCancel = () => {
    setShowForm(false);
    setEditingProduct(null);
  };

  return (
    <div className="container">
      <h1>Управление товарами</h1>

      {!showForm && (
        <button 
          className="btn btn-success" 
          onClick={() => setShowForm(true)}
          style={{ marginBottom: '20px' }}
        >
          + Добавить товар
        </button>
      )}

      {showForm && (
        <ProductForm
          onSubmit={editingProduct ? handleUpdate : handleCreate}
          initialData={editingProduct}
          onCancel={handleCancel}
        />
      )}

      {!showForm && (
        <ProductList
          products={products}
          onEdit={handleEdit}
          onDelete={handleDelete}
          loading={loading}
          error={error}
        />
      )}
    </div>
  );
};

export default HomePage;