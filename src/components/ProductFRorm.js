import React, { useState, useEffect } from 'react';

const ProductForm = ({ onSubmit, initialData, onCancel }) => {
  const [formData, setFormData] = useState({
    brand: '',
    model: '',
    title: '',
    description: '',
    price: '',
    quantity: '',
    storage: '',
    color: '',
    screen: '',
    camera: '',
    battery: '',
    os: '',
    cpu: '',
    ram: ''
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        brand: initialData.brand || '',
        model: initialData.model || '',
        title: initialData.title || '',
        description: initialData.description || '',
        price: initialData.price || '',
        quantity: initialData.quantity || '',
        storage: initialData.storage || '',
        color: initialData.color || '',
        screen: initialData.specs?.screen || '',
        camera: initialData.specs?.camera || '',
        battery: initialData.specs?.battery || '',
        os: initialData.specs?.os || '',
        cpu: initialData.specs?.cpu || '',
        ram: initialData.specs?.ram || ''
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const productData = {
      brand: formData.brand,
      model: formData.model,
      title: formData.title,
      description: formData.description,
      price: Number(formData.price),
      quantity: Number(formData.quantity),
      storage: formData.storage,
      color: formData.color,
      screen: formData.screen,
      camera: formData.camera,
      battery: formData.battery,
      os: formData.os,
      cpu: formData.cpu,
      ram: formData.ram
    };

    onSubmit(productData);
  };

  return (
    <div className="form-container">
      <h2>{initialData ? 'Редактировать товар' : 'Добавить новый товар'}</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Бренд:</label>
          <input
            type="text"
            name="brand"
            value={formData.brand}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Модель:</label>
          <input
            type="text"
            name="model"
            value={formData.model}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Название:</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Описание:</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="3"
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Цена (₽):</label>
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              required
              min="0"
            />
          </div>

          <div className="form-group">
            <label>Количество:</label>
            <input
              type="number"
              name="quantity"
              value={formData.quantity}
              onChange={handleChange}
              required
              min="0"
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Хранилище:</label>
            <input
              type="text"
              name="storage"
              value={formData.storage}
              onChange={handleChange}
              placeholder="например, 128GB"
            />
          </div>

          <div className="form-group">
            <label>Цвет:</label>
            <input
              type="text"
              name="color"
              value={formData.color}
              onChange={handleChange}
            />
          </div>
        </div>

        <h3>Характеристики</h3>

        <div className="form-row">
          <div className="form-group">
            <label>Экран:</label>
            <input
              type="text"
              name="screen"
              value={formData.screen}
              onChange={handleChange}
              placeholder="например, 6.1 OLED"
            />
          </div>

          <div className="form-group">
            <label>Камера:</label>
            <input
              type="text"
              name="camera"
              value={formData.camera}
              onChange={handleChange}
              placeholder="например, 48MP"
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Батарея:</label>
            <input
              type="text"
              name="battery"
              value={formData.battery}
              onChange={handleChange}
              placeholder="например, 4000mAh"
            />
          </div>

          <div className="form-group">
            <label>ОС:</label>
            <input
              type="text"
              name="os"
              value={formData.os}
              onChange={handleChange}
              placeholder="например, iOS 17"
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Процессор:</label>
            <input
              type="text"
              name="cpu"
              value={formData.cpu}
              onChange={handleChange}
              placeholder="например, A17 Pro"
            />
          </div>

          <div className="form-group">
            <label>RAM:</label>
            <input
              type="text"
              name="ram"
              value={formData.ram}
              onChange={handleChange}
              placeholder="например, 8GB"
            />
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-success">
            {initialData ? 'Сохранить изменения' : 'Добавить товар'}
          </button>
          {onCancel && (
            <button type="button" className="btn btn-secondary" onClick={onCancel}>
              Отмена
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default ProductForm;