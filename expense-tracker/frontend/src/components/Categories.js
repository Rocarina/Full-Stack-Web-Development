import React, { useState } from 'react';
import './Categories.css';

const API_BASE = 'http://localhost:5000/api';

function Categories({ categories, userId, onRefresh }) {
  const [newCategory, setNewCategory] = useState({ name: '', plannedBudget: '' });
  const [editingCategory, setEditingCategory] = useState(null);
  const [editForm, setEditForm] = useState({ name: '', plannedBudget: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const validCategories = Array.isArray(categories) ? categories : [];

  const checkDuplicateCategory = (name, excludeId = null) => {
    return validCategories.some(cat => 
      cat.name.toLowerCase() === name.toLowerCase() && cat.id !== excludeId
    );
  };

  const handleCreateCategory = async () => {
    setError('');
    setSuccess('');
    setIsSubmitting(true);

    if (!userId) {
      setError('User not initialized. Please refresh the page.');
      setIsSubmitting(false);
      return;
    }

    if (!newCategory.name || newCategory.name.trim() === '') {
      setError('Please enter a category name');
      setIsSubmitting(false);
      return;
    }

    if (checkDuplicateCategory(newCategory.name.trim())) {
      setError(`Category "${newCategory.name}" already exists. Please use a different name.`);
      setIsSubmitting(false);
      return;
    }

    const budgetAmount = parseFloat(newCategory.plannedBudget);
    if (!newCategory.plannedBudget || isNaN(budgetAmount) || budgetAmount <= 0) {
      setError('Please enter a valid budget amount (must be greater than 0)');
      setIsSubmitting(false);
      return;
    }
    
    try {
      const categoryData = {
        name: newCategory.name.trim(),
        plannedBudget: budgetAmount,
        userId: parseInt(userId)
      };

      const response = await fetch(`${API_BASE}/categories`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(categoryData)
      });

      if (response.ok) {
        const data = await response.json();
        setNewCategory({ name: '', plannedBudget: '' });
        setSuccess(`Category "${data.name}" created successfully!`);
        setTimeout(() => setSuccess(''), 3000);
        if (onRefresh) await onRefresh();
      } else {
        const errorData = await response.json();
        setError(errorData.message || 'Failed to create category');
      }
    } catch (error) {
      setError(`Network error: ${error.message}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const startEdit = (category) => {
    setEditingCategory(category.id);
    setEditForm({
      name: category.name,
      plannedBudget: category.plannedBudget.toString()
    });
    setError('');
    setSuccess('');
  };

  const cancelEdit = () => {
    setEditingCategory(null);
    setEditForm({ name: '', plannedBudget: '' });
    setError('');
  };

  const handleUpdateCategory = async (categoryId) => {
    setError('');
    setSuccess('');
    setIsSubmitting(true);

    if (!editForm.name || editForm.name.trim() === '') {
      setError('Please enter a category name');
      setIsSubmitting(false);
      return;
    }

    if (checkDuplicateCategory(editForm.name.trim(), categoryId)) {
      setError(`Category "${editForm.name}" already exists. Please use a different name.`);
      setIsSubmitting(false);
      return;
    }

    const budgetAmount = parseFloat(editForm.plannedBudget);
    if (!editForm.plannedBudget || isNaN(budgetAmount) || budgetAmount <= 0) {
      setError('Please enter a valid budget amount');
      setIsSubmitting(false);
      return;
    }

    try {
      const response = await fetch(`${API_BASE}/categories/${categoryId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: editForm.name.trim(),
          plannedBudget: budgetAmount
        })
      });

      if (response.ok) {
        setSuccess('Category updated successfully!');
        setTimeout(() => setSuccess(''), 3000);
        setEditingCategory(null);
        if (onRefresh) await onRefresh();
      } else {
        const errorData = await response.json();
        setError(errorData.message || 'Failed to update category');
      }
    } catch (error) {
      setError(`Network error: ${error.message}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteCategory = async (categoryId) => {
    try {
      const response = await fetch(`${API_BASE}/categories/${categoryId}`, {
        method: 'DELETE'
      });

      if (response.ok) {
        setSuccess('Category deleted successfully!');
        setTimeout(() => setSuccess(''), 3000);
        setDeleteConfirm(null);
        if (onRefresh) await onRefresh();
      } else {
        const errorData = await response.json();
        setError(errorData.message || 'Failed to delete category');
        setDeleteConfirm(null);
      }
    } catch (error) {
      setError(`Network error: ${error.message}`);
      setDeleteConfirm(null);
    }
  };

  return (
    <div className="categories-page">
      <div className="card">
        <h2 className="card-title">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
          </svg>
          Create New Category
        </h2>

        {error && <div className="error-message"><strong>Error:</strong> {error}</div>}
        {success && <div className="success-message"><strong>Success!</strong> {success}</div>}
        
        <div className="form-group">
          <input
            type="text"
            placeholder="Category Name (e.g., Food, Transport, Entertainment)"
            value={newCategory.name}
            onChange={(e) => setNewCategory({ ...newCategory, name: e.target.value })}
            className="form-input"
            disabled={isSubmitting}
          />
          <input
            type="number"
            step="0.01"
            min="0.01"
            placeholder="Planned Budget (e.g., 500.00)"
            value={newCategory.plannedBudget}
            onChange={(e) => setNewCategory({ ...newCategory, plannedBudget: e.target.value })}
            className="form-input"
            disabled={isSubmitting}
          />
          <button onClick={handleCreateCategory} className="btn-primary" disabled={isSubmitting}>
            {isSubmitting ? 'Creating...' : 'Create Category'}
          </button>
        </div>
      </div>

      <div className="card">
        <h2 className="card-title">Your Categories ({validCategories.length})</h2>
        
        {validCategories.length === 0 ? (
          <div className="empty-state">
            <p>No categories yet.</p>
            <p>Create your first category above to start tracking expenses!</p>
          </div>
        ) : (
          <div className="categories-grid">
            {validCategories.map((cat) => {
              const spent = (cat.plannedBudget || 0) - (cat.remainingBudget || 0);
              const remaining = cat.remainingBudget || 0;
              const percentage = cat.plannedBudget > 0 ? ((remaining / cat.plannedBudget) * 100) : 0;
              const isEditing = editingCategory === cat.id;
              
              return (
                <div key={cat.id} className="category-card">
                  {isEditing ? (
                    <div className="edit-mode">
                      <h3 className="category-card-title">Edit Category</h3>
                      <div className="form-group">
                        <input
                          type="text"
                          value={editForm.name}
                          onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                          className="form-input"
                          placeholder="Category Name"
                        />
                        <input
                          type="number"
                          step="0.01"
                          min="0.01"
                          value={editForm.plannedBudget}
                          onChange={(e) => setEditForm({ ...editForm, plannedBudget: e.target.value })}
                          className="form-input"
                          placeholder="Planned Budget"
                        />
                        <div className="button-group">
                          <button onClick={() => handleUpdateCategory(cat.id)} className="btn-save" disabled={isSubmitting}>
                            {isSubmitting ? 'Saving...' : 'Save'}
                          </button>
                          <button onClick={cancelEdit} className="btn-cancel">Cancel</button>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="category-header-row">
                        <h3 className="category-card-title">{cat.name}</h3>
                        <div className="action-buttons">
                          <button onClick={() => startEdit(cat)} className="btn-edit" title="Edit">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                            </svg>
                          </button>
                          <button 
                            onClick={() => setDeleteConfirm(cat.id)} 
                            className="btn-delete" 
                            title="Delete"
                          >
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <polyline points="3 6 5 6 21 6"></polyline>
                              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                            </svg>
                          </button>
                        </div>
                      </div>

                      {deleteConfirm === cat.id && (
                        <div className="delete-confirm">
                          <p>Delete "{cat.name}"?</p>
                          <div className="button-group">
                            <button onClick={() => handleDeleteCategory(cat.id)} className="btn-confirm-delete">Delete</button>
                            <button onClick={() => setDeleteConfirm(null)} className="btn-cancel">Cancel</button>
                          </div>
                        </div>
                      )}

                      <div className="category-progress">
                        <div className="progress-bar">
                          <div 
                            className="progress-fill" 
                            style={{ 
                              width: `${Math.max(0, Math.min(100, percentage))}%`,
                              backgroundColor: percentage > 50 ? '#22c55e' : percentage > 20 ? '#eab308' : '#ef4444'
                            }}
                          ></div>
                        </div>
                        <span className="progress-text">{Math.round(percentage)}% remaining</span>
                      </div>

                      <div className="category-details">
                        <div className="detail-row">
                          <span className="detail-label">Planned Budget</span>
                          <span className="detail-value">${(cat.plannedBudget || 0).toFixed(2)}</span>
                        </div>
                        <div className="detail-row">
                          <span className="detail-label">Remaining</span>
                          <span className={`detail-value ${remaining > 0 ? 'positive' : 'negative'}`}>
                            ${remaining.toFixed(2)}
                          </span>
                        </div>
                        <div className="detail-row">
                          <span className="detail-label">Spent</span>
                          <span className="detail-value spent">${spent.toFixed(2)}</span>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default Categories;