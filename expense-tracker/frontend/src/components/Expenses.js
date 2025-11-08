import React, { useState } from 'react';
import './Expenses.css';

const API_BASE = 'http://localhost:5000/api';

function Expenses({ expenses, categories, userId, onRefresh }) {
  const [newExpense, setNewExpense] = useState({ title: '', amount: '', categoryId: '' });
  const [editingExpense, setEditingExpense] = useState(null);
  const [editForm, setEditForm] = useState({ title: '', amount: '', categoryId: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const validExpenses = Array.isArray(expenses) ? expenses : [];
  const validCategories = Array.isArray(categories) ? categories : [];

  const handleCreateExpense = async () => {
    setError('');
    setSuccess('');
    setIsSubmitting(true);

    if (!userId) {
      setError('User not initialized. Please refresh the page.');
      setIsSubmitting(false);
      return;
    }

    if (validCategories.length === 0) {
      setError('No categories available! Please create a category first in the Categories tab.');
      setIsSubmitting(false);
      return;
    }

    if (!newExpense.title || newExpense.title.trim() === '') {
      setError('Please enter an expense title');
      setIsSubmitting(false);
      return;
    }

    const expenseAmount = parseFloat(newExpense.amount);
    if (!newExpense.amount || isNaN(expenseAmount) || expenseAmount <= 0) {
      setError('Please enter a valid amount (must be greater than 0)');
      setIsSubmitting(false);
      return;
    }

    if (!newExpense.categoryId) {
      setError('Please select a category');
      setIsSubmitting(false);
      return;
    }
    
    try {
      const expenseData = {
        title: newExpense.title.trim(),
        amount: expenseAmount,
        categoryId: parseInt(newExpense.categoryId),
        userId: parseInt(userId)
      };

      const response = await fetch(`${API_BASE}/expenses`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(expenseData)
      });
      
      if (response.ok) {
        const data = await response.json();
        setNewExpense({ title: '', amount: '', categoryId: '' });
        setSuccess(`Expense "${data.title}" added successfully!`);
        setTimeout(() => setSuccess(''), 3000);
        if (onRefresh) await onRefresh();
      } else {
        const errorData = await response.json();
        setError(errorData.message || 'Failed to create expense');
      }
    } catch (error) {
      setError(`Network error: ${error.message}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const startEdit = (expense) => {
    setEditingExpense(expense.id);
    setEditForm({
      title: expense.title,
      amount: expense.amount.toString(),
      categoryId: expense.categoryId.toString()
    });
    setError('');
    setSuccess('');
  };

  const cancelEdit = () => {
    setEditingExpense(null);
    setEditForm({ title: '', amount: '', categoryId: '' });
    setError('');
  };

  const handleUpdateExpense = async (expenseId) => {
    setError('');
    setSuccess('');
    setIsSubmitting(true);

    if (!editForm.title || editForm.title.trim() === '') {
      setError('Please enter an expense title');
      setIsSubmitting(false);
      return;
    }

    const expenseAmount = parseFloat(editForm.amount);
    if (!editForm.amount || isNaN(expenseAmount) || expenseAmount <= 0) {
      setError('Please enter a valid amount');
      setIsSubmitting(false);
      return;
    }

    if (!editForm.categoryId) {
      setError('Please select a category');
      setIsSubmitting(false);
      return;
    }

    try {
      const response = await fetch(`${API_BASE}/expenses/${expenseId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: editForm.title.trim(),
          amount: expenseAmount,
          categoryId: parseInt(editForm.categoryId)
        })
      });

      if (response.ok) {
        setSuccess('Expense updated successfully!');
        setTimeout(() => setSuccess(''), 3000);
        setEditingExpense(null);
        if (onRefresh) await onRefresh();
      } else {
        const errorData = await response.json();
        setError(errorData.message || 'Failed to update expense');
      }
    } catch (error) {
      setError(`Network error: ${error.message}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteExpense = async (expenseId) => {
    try {
      const response = await fetch(`${API_BASE}/expenses/${expenseId}`, {
        method: 'DELETE'
      });

      if (response.ok) {
        setSuccess('Expense deleted successfully!');
        setTimeout(() => setSuccess(''), 3000);
        setDeleteConfirm(null);
        if (onRefresh) await onRefresh();
      } else {
        const errorData = await response.json();
        setError(errorData.message || 'Failed to delete expense');
        setDeleteConfirm(null);
      }
    } catch (error) {
      setError(`Network error: ${error.message}`);
      setDeleteConfirm(null);
    }
  };

  return (
    <div className="expenses-page">
      <div className="card">
        <h2 className="card-title">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
          </svg>
          Add New Expense
        </h2>

        {error && <div className="error-message"><strong>Error:</strong> {error}</div>}
        {success && <div className="success-message"><strong>Success!</strong> {success}</div>}

        {validCategories.length === 0 && (
          <div className="warning-message">
            No categories available! Please go to the Categories tab and create at least one category first.
          </div>
        )}
        
        <div className="form-group">
          <input
            type="text"
            placeholder="Expense Title (e.g., Groceries at Walmart, Gas Station)"
            value={newExpense.title}
            onChange={(e) => setNewExpense({ ...newExpense, title: e.target.value })}
            className="form-input"
            disabled={isSubmitting || validCategories.length === 0}
          />
          <input
            type="number"
            step="0.01"
            min="0.01"
            placeholder="Amount (e.g., 50.00)"
            value={newExpense.amount}
            onChange={(e) => setNewExpense({ ...newExpense, amount: e.target.value })}
            className="form-input"
            disabled={isSubmitting || validCategories.length === 0}
          />
          <select
            value={newExpense.categoryId}
            onChange={(e) => setNewExpense({ ...newExpense, categoryId: e.target.value })}
            className="form-select"
            disabled={isSubmitting || validCategories.length === 0}
          >
            <option value="">-- Select Category --</option>
            {validCategories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name} (Remaining: ${cat.remainingBudget.toFixed(2)})
              </option>
            ))}
          </select>
          <button 
            onClick={handleCreateExpense} 
            className="btn-primary"
            disabled={isSubmitting || validCategories.length === 0}
          >
            {isSubmitting ? 'Adding...' : 'Add Expense'}
          </button>
        </div>
      </div>

      <div className="card">
        <h2 className="card-title">All Expenses ({validExpenses.length})</h2>
        
        {validExpenses.length === 0 ? (
          <div className="empty-state">
            <p>No expenses recorded yet.</p>
            <p>Add your first expense above to start tracking your spending!</p>
          </div>
        ) : (
          <div className="expenses-detailed-list">
            {validExpenses.map((exp) => {
              const isEditing = editingExpense === exp.id;
              const expDate = new Date(exp.date);
              const formattedDate = expDate.toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'short', 
                day: 'numeric'
              });

              return (
                <div key={exp.id} className="expense-detailed-item">
                  {isEditing ? (
                    <div className="edit-mode-expense">
                      <div className="form-group">
                        <input
                          type="text"
                          value={editForm.title}
                          onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                          className="form-input"
                          placeholder="Expense Title"
                        />
                        <input
                          type="number"
                          step="0.01"
                          min="0.01"
                          value={editForm.amount}
                          onChange={(e) => setEditForm({ ...editForm, amount: e.target.value })}
                          className="form-input"
                          placeholder="Amount"
                        />
                        <select
                          value={editForm.categoryId}
                          onChange={(e) => setEditForm({ ...editForm, categoryId: e.target.value })}
                          className="form-select"
                        >
                          {validCategories.map((cat) => (
                            <option key={cat.id} value={cat.id}>
                              {cat.name}
                            </option>
                          ))}
                        </select>
                        <div className="button-group">
                          <button onClick={() => handleUpdateExpense(exp.id)} className="btn-save" disabled={isSubmitting}>
                            {isSubmitting ? 'Saving...' : 'Save'}
                          </button>
                          <button onClick={cancelEdit} className="btn-cancel">Cancel</button>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="expense-info">
                        <p className="expense-detailed-title">{exp.title}</p>
                        <p className="expense-detailed-category">
                          Category: {exp.category ? exp.category.name : 'Unknown'}
                        </p>
                        <p className="expense-date">{formattedDate}</p>
                      </div>
                      <div className="expense-right">
                        <span className="expense-detailed-amount">-${exp.amount.toFixed(2)}</span>
                        <div className="action-buttons">
                          <button onClick={() => startEdit(exp)} className="btn-edit" title="Edit">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                            </svg>
                          </button>
                          <button onClick={() => setDeleteConfirm(exp.id)} className="btn-delete" title="Delete">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <polyline points="3 6 5 6 21 6"></polyline>
                              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                            </svg>
                          </button>
                        </div>
                      </div>
                      {deleteConfirm === exp.id && (
                        <div className="delete-confirm-expense">
                          <p>Delete this expense?</p>
                          <div className="button-group">
                            <button onClick={() => handleDeleteExpense(exp.id)} className="btn-confirm-delete">Delete</button>
                            <button onClick={() => setDeleteConfirm(null)} className="btn-cancel">Cancel</button>
                          </div>
                        </div>
                      )}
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

export default Expenses;