import React, { useState } from 'react';
import './UserManagement.css';

const API_BASE = 'http://localhost:5000/api';

function UserManagement({ allUsers, currentUser, onUserSwitch, onRefresh }) {
  const [newUser, setNewUser] = useState({ name: '', totalBalance: '' });
  const [editingUser, setEditingUser] = useState(null);
  const [editForm, setEditForm] = useState({ name: '', totalBalance: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const validUsers = Array.isArray(allUsers) ? allUsers : [];

  const handleCreateUser = async () => {
    setError('');
    setSuccess('');
    setIsSubmitting(true);

    if (!newUser.name || newUser.name.trim() === '') {
      setError('Please enter a user name');
      setIsSubmitting(false);
      return;
    }

    const balanceAmount = parseFloat(newUser.totalBalance);
    if (!newUser.totalBalance || isNaN(balanceAmount) || balanceAmount < 0) {
      setError('Please enter a valid balance amount (must be 0 or greater)');
      setIsSubmitting(false);
      return;
    }
    
    try {
      const response = await fetch(`${API_BASE}/users`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: newUser.name.trim(),
          totalBalance: balanceAmount
        })
      });

      if (response.ok) {
        const data = await response.json();
        setNewUser({ name: '', totalBalance: '' });
        setSuccess(`User "${data.name}" created successfully!`);
        setTimeout(() => setSuccess(''), 3000);
        if (onRefresh) await onRefresh();
      } else {
        const errorData = await response.json();
        setError(errorData.message || 'Failed to create user');
      }
    } catch (error) {
      setError(`Network error: ${error.message}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const startEdit = (user) => {
    setEditingUser(user.id);
    setEditForm({
      name: user.name,
      totalBalance: user.totalBalance.toString()
    });
    setError('');
    setSuccess('');
  };

  const cancelEdit = () => {
    setEditingUser(null);
    setEditForm({ name: '', totalBalance: '' });
    setError('');
  };

  const handleUpdateUser = async (userId) => {
    setError('');
    setSuccess('');
    setIsSubmitting(true);

    if (!editForm.name || editForm.name.trim() === '') {
      setError('Please enter a user name');
      setIsSubmitting(false);
      return;
    }

    const balanceAmount = parseFloat(editForm.totalBalance);
    if (editForm.totalBalance === '' || isNaN(balanceAmount) || balanceAmount < 0) {
      setError('Please enter a valid balance amount');
      setIsSubmitting(false);
      return;
    }

    try {
      const response = await fetch(`${API_BASE}/users/${userId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: editForm.name.trim(),
          totalBalance: balanceAmount
        })
      });

      if (response.ok) {
        setSuccess('User updated successfully!');
        setTimeout(() => setSuccess(''), 3000);
        setEditingUser(null);
        if (onRefresh) await onRefresh();
      } else {
        const errorData = await response.json();
        setError(errorData.message || 'Failed to update user');
      }
    } catch (error) {
      setError(`Network error: ${error.message}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteUser = async (userId) => {
    if (validUsers.length === 1) {
      setError('Cannot delete the last user. At least one user must exist.');
      setDeleteConfirm(null);
      return;
    }

    try {
      const response = await fetch(`${API_BASE}/users/${userId}`, {
        method: 'DELETE'
      });

      if (response.ok) {
        setSuccess('User deleted successfully!');
        setTimeout(() => setSuccess(''), 3000);
        setDeleteConfirm(null);
        
        if (currentUser && currentUser.id === userId) {
          const remainingUsers = validUsers.filter(u => u.id !== userId);
          if (remainingUsers.length > 0 && onUserSwitch) {
            await onUserSwitch(remainingUsers[0].id);
          }
        }
        
        if (onRefresh) await onRefresh();
      } else {
        const errorData = await response.json();
        setError(errorData.message || 'Failed to delete user');
        setDeleteConfirm(null);
      }
    } catch (error) {
      setError(`Network error: ${error.message}`);
      setDeleteConfirm(null);
    }
  };

  return (
    <div className="user-management-page">
      <div className="card">
        <h2 className="card-title">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
            <circle cx="8.5" cy="7" r="4"></circle>
            <line x1="20" y1="8" x2="20" y2="14"></line>
            <line x1="23" y1="11" x2="17" y2="11"></line>
          </svg>
          Create New User
        </h2>

        {error && <div className="error-message"><strong>Error:</strong> {error}</div>}
        {success && <div className="success-message"><strong>Success!</strong> {success}</div>}
        
        <div className="form-group">
          <input
            type="text"
            placeholder="User Name (e.g., John Doe)"
            value={newUser.name}
            onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
            className="form-input"
            disabled={isSubmitting}
          />
          <input
            type="number"
            step="0.01"
            min="0"
            placeholder="Initial Balance (e.g., 10000.00)"
            value={newUser.totalBalance}
            onChange={(e) => setNewUser({ ...newUser, totalBalance: e.target.value })}
            className="form-input"
            disabled={isSubmitting}
          />
          <button onClick={handleCreateUser} className="btn-primary" disabled={isSubmitting}>
            {isSubmitting ? 'Creating...' : 'Create User'}
          </button>
        </div>
      </div>

      <div className="card">
        <h2 className="card-title">All Users ({validUsers.length})</h2>
        
        {validUsers.length === 0 ? (
          <div className="empty-state">
            <p>No users found.</p>
            <p>Create your first user above!</p>
          </div>
        ) : (
          <div className="users-grid">
            {validUsers.map((user) => {
              const isEditing = editingUser === user.id;
              const isCurrent = currentUser && currentUser.id === user.id;
              
              return (
                <div key={user.id} className={`user-card ${isCurrent ? 'current-user' : ''}`}>
                  {isEditing ? (
                    <div className="edit-mode">
                      <h3 className="user-card-title">Edit User</h3>
                      <div className="form-group">
                        <input
                          type="text"
                          value={editForm.name}
                          onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                          className="form-input"
                          placeholder="User Name"
                        />
                        <input
                          type="number"
                          step="0.01"
                          min="0"
                          value={editForm.totalBalance}
                          onChange={(e) => setEditForm({ ...editForm, totalBalance: e.target.value })}
                          className="form-input"
                          placeholder="Total Balance"
                        />
                        <div className="button-group">
                          <button onClick={() => handleUpdateUser(user.id)} className="btn-save" disabled={isSubmitting}>
                            {isSubmitting ? 'Saving...' : 'Save'}
                          </button>
                          <button onClick={cancelEdit} className="btn-cancel">Cancel</button>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="user-header-row">
                        <h3 className="user-card-title">
                          {user.name}
                          {isCurrent && <span className="current-badge">Current</span>}
                        </h3>
                        <div className="action-buttons">
                          {!isCurrent && (
                            <button onClick={() => onUserSwitch(user.id)} className="btn-switch" title="Switch to this user">
                              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <polyline points="1 4 1 10 7 10"></polyline>
                                <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"></path>
                              </svg>
                            </button>
                          )}
                          <button onClick={() => startEdit(user)} className="btn-edit" title="Edit">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                            </svg>
                          </button>
                          <button onClick={() => setDeleteConfirm(user.id)} className="btn-delete" title="Delete">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <polyline points="3 6 5 6 21 6"></polyline>
                              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                            </svg>
                          </button>
                        </div>
                      </div>

                      {deleteConfirm === user.id && (
                        <div className="delete-confirm">
                          <p>Delete user "{user.name}"? This will also delete all their categories and expenses!</p>
                          <div className="button-group">
                            <button onClick={() => handleDeleteUser(user.id)} className="btn-confirm-delete">Delete</button>
                            <button onClick={() => setDeleteConfirm(null)} className="btn-cancel">Cancel</button>
                          </div>
                        </div>
                      )}

                      <div className="user-details">
                        <div className="detail-row">
                          <span className="detail-label">Total Balance</span>
                          <span className="detail-value balance">${user.totalBalance.toFixed(2)}</span>
                        </div>
                        <div className="detail-row">
                          <span className="detail-label">User ID</span>
                          <span className="detail-value">#{user.id}</span>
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

export default UserManagement;