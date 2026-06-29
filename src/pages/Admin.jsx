/**
 * Admin.jsx - Admin panel for managing products.
 * Allows CRUD operations on locally-stored admin products.
 * Note: This is a frontend-only admin panel. Changes are stored in localStorage.
 */

import React, { useState, useMemo } from 'react';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../utils/formatPrice';

// Available categories for the admin form
const CATEGORIES = ['electronics', 'jewelery', "men's clothing", "women's clothing"];

// Blank form state
const EMPTY_FORM = {
  title: '',
  price: '',
  description: '',
  category: 'electronics',
  image: '',
};

function Admin() {
  const { adminProducts, createAdminProduct, updateAdminProduct, deleteAdminProduct } = useStore();

  // Form state
  const [form, setForm] = useState(EMPTY_FORM);

  // ID of product being edited (null = create mode)
  const [editingId, setEditingId] = useState(null);

  // Search within admin products
  const [searchTerm, setSearchTerm] = useState('');

  // Whether the form panel is shown
  const [showForm, setShowForm] = useState(false);

  // Form validation errors
  const [errors, setErrors] = useState({});

  /**
   * Filter admin products by search term.
   */
  const filteredProducts = useMemo(() => {
    if (!searchTerm.trim()) return adminProducts;
    return adminProducts.filter(p =>
      p.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [adminProducts, searchTerm]);

  /**
   * Validates the form before saving.
   */
  function validateForm() {
    const newErrors = {};
    if (!form.title.trim()) newErrors.title = 'Title is required.';
    if (!form.price || isNaN(form.price) || parseFloat(form.price) <= 0) {
      newErrors.price = 'Please enter a valid price.';
    }
    if (!form.description.trim()) newErrors.description = 'Description is required.';
    if (!form.image.trim()) newErrors.image = 'Image URL is required.';
    return newErrors;
  }

  /**
   * Handle form input changes.
   */
  function handleChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  }

  /**
   * Handles form submission (create or update).
   */
  function handleSubmit(e) {
    e.preventDefault();

    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const productData = {
      ...form,
      price: parseFloat(form.price),
    };

    if (editingId) {
      // Update existing product
      updateAdminProduct(editingId, productData);
      setEditingId(null);
    } else {
      // Create new product
      createAdminProduct(productData);
    }

    // Reset form
    setForm(EMPTY_FORM);
    setErrors({});
    setShowForm(false);
  }

  /**
   * Populates the form with an existing product's data for editing.
   */
  function handleEdit(product) {
    setForm({
      title: product.title,
      price: String(product.price),
      description: product.description,
      category: product.category,
      image: product.image,
    });
    setEditingId(product.id);
    setShowForm(true);
    // Scroll to form
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /**
   * Cancels editing and resets the form.
   */
  function handleCancel() {
    setForm(EMPTY_FORM);
    setEditingId(null);
    setErrors({});
    setShowForm(false);
  }

  return (
    <div className="admin-page">
      {/* Admin header */}
      <div className="admin-header">
        <div>
          <h1 className="admin-title">⚙️ Admin Panel</h1>
          <p className="admin-subtitle">Manage your product catalog</p>
        </div>
        <button
          className="btn btn-primary"
          onClick={() => { setShowForm(true); setEditingId(null); setForm(EMPTY_FORM); }}
        >
          + Add New Product
        </button>
      </div>

      {/* ─── Product Form ──────────────────────────────────────────────── */}
      {showForm && (
        <div className="admin-form-card">
          <h2 className="admin-form-title">
            {editingId ? '✏️ Edit Product' : '➕ Add New Product'}
          </h2>

          <form onSubmit={handleSubmit} className="admin-form" noValidate>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="admin-title">Product Title *</label>
                <input
                  id="admin-title"
                  name="title"
                  type="text"
                  value={form.title}
                  onChange={handleChange}
                  className={errors.title ? 'input-error' : ''}
                  placeholder="e.g. Wireless Headphones"
                />
                {errors.title && <span className="field-error">{errors.title}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="admin-price">Price ($) *</label>
                <input
                  id="admin-price"
                  name="price"
                  type="number"
                  step="0.01"
                  min="0"
                  value={form.price}
                  onChange={handleChange}
                  className={errors.price ? 'input-error' : ''}
                  placeholder="e.g. 29.99"
                />
                {errors.price && <span className="field-error">{errors.price}</span>}
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="admin-category">Category *</label>
              <select
                id="admin-category"
                name="category"
                value={form.category}
                onChange={handleChange}
              >
                {CATEGORIES.map(cat => (
                  <option key={cat} value={cat}>
                    {cat.charAt(0).toUpperCase() + cat.slice(1)}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="admin-image">Image URL *</label>
              <input
                id="admin-image"
                name="image"
                type="url"
                value={form.image}
                onChange={handleChange}
                className={errors.image ? 'input-error' : ''}
                placeholder="https://example.com/product-image.jpg"
              />
              {errors.image && <span className="field-error">{errors.image}</span>}

              {/* Image preview */}
              {form.image && (
                <img
                  src={form.image}
                  alt="Preview"
                  className="admin-image-preview"
                  onError={(e) => { e.target.style.display = 'none'; }}
                />
              )}
            </div>

            <div className="form-group">
              <label htmlFor="admin-description">Description *</label>
              <textarea
                id="admin-description"
                name="description"
                value={form.description}
                onChange={handleChange}
                className={errors.description ? 'input-error' : ''}
                placeholder="Describe the product..."
                rows={4}
              ></textarea>
              {errors.description && <span className="field-error">{errors.description}</span>}
            </div>

            <div className="admin-form-actions">
              <button type="submit" className="btn btn-primary">
                {editingId ? 'Save Changes' : 'Create Product'}
              </button>
              <button type="button" className="btn btn-outline" onClick={handleCancel}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ─── Product List ──────────────────────────────────────────────── */}
      <div className="admin-products-section">
        <div className="admin-products-header">
          <h2>Products ({filteredProducts.length})</h2>

          {/* Search within admin products */}
          <input
            type="text"
            className="admin-search"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {adminProducts.length === 0 ? (
          <div className="admin-empty">
            <p>No admin products yet. Click "Add New Product" to create one.</p>
          </div>
        ) : (
          <div className="admin-products-grid">
            {filteredProducts.map(product => (
              <div key={product.id} className="admin-product-card">
                {/* Product image */}
                <img
                  src={product.image}
                  alt={product.title}
                  className="admin-product-image"
                  onError={(e) => { e.target.src = 'https://via.placeholder.com/150x150?text=?'; }}
                />

                <div className="admin-product-info">
                  <span className="product-category-badge">{product.category}</span>
                  <h3 className="admin-product-title">{product.title}</h3>
                  <p className="admin-product-price">{formatPrice(product.price)}</p>
                  <p className="admin-product-description">
                    {product.description.substring(0, 80)}...
                  </p>
                </div>

                <div className="admin-product-actions">
                  <button className="btn btn-outline" onClick={() => handleEdit(product)}>
                    ✏️ Edit
                  </button>
                  <button
                    className="btn btn-danger"
                    onClick={() => {
                      if (window.confirm('Delete this product?')) {
                        deleteAdminProduct(product.id);
                      }
                    }}
                  >
                    🗑️ Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Admin;
