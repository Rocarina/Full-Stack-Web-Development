import React from 'react';
import './Dashboard.css';

function Dashboard({ categories, expenses }) {
  // Ensure categories and expenses are arrays
  const validCategories = Array.isArray(categories) ? categories : [];
  const validExpenses = Array.isArray(expenses) ? expenses : [];

  const totalBudget = validCategories.reduce((sum, cat) => sum + cat.plannedBudget, 0);
  const totalSpent = validExpenses.reduce((sum, exp) => sum + exp.amount, 0);
  const totalRemaining = totalBudget - totalSpent;

  const getCategoryColor = (index) => {
    const colors = ['blue', 'green', 'purple', 'pink', 'yellow', 'indigo'];
    return colors[index % colors.length];
  };

  return (
    <div className="dashboard">
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-content">
            <div>
              <p className="stat-label">Total Budget</p>
              <p className="stat-value">${totalBudget.toFixed(2)}</p>
            </div>
            <div className="stat-icon blue">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21.21 15.89A10 10 0 1 1 8 2.83"/>
                <path d="M22 12A10 10 0 0 0 12 2v10z"/>
              </svg>
            </div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-content">
            <div>
              <p className="stat-label">Total Spent</p>
              <p className="stat-value">${totalSpent.toFixed(2)}</p>
            </div>
            <div className="stat-icon red">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/>
                <polyline points="17 6 23 6 23 12"/>
              </svg>
            </div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-content">
            <div>
              <p className="stat-label">Remaining</p>
              <p className="stat-value">${totalRemaining.toFixed(2)}</p>
            </div>
            <div className="stat-icon green">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 12V8H6a2 2 0 0 1-2-2c0-1.1.9-2 2-2h12v4"/>
                <path d="M4 6v12c0 1.1.9 2 2 2h14v-4"/>
                <path d="M18 12a2 2 0 0 0-2 2c0 1.1.9 2 2 2h4v-4h-4z"/>
              </svg>
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <h2 className="card-title">Budget Categories</h2>
        {validCategories.length === 0 ? (
          <p className="empty-state">No categories yet. Create one in the Categories tab!</p>
        ) : (
          <div className="categories-list">
            {validCategories.map((cat, idx) => {
              const percentage = (cat.remainingBudget / cat.plannedBudget) * 100;
              return (
                <div key={cat.id} className="category-item">
                  <div className="category-header">
                    <span className="category-name">{cat.name}</span>
                    <span className="category-amounts">
                      ${cat.remainingBudget.toFixed(2)} / ${cat.plannedBudget.toFixed(2)}
                    </span>
                  </div>
                  <div className="progress-bar">
                    <div
                      className={`progress-fill ${getCategoryColor(idx)}`}
                      style={{ width: `${Math.max(0, percentage)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div className="card">
        <h2 className="card-title">Recent Expenses</h2>
        {validExpenses.length === 0 ? (
          <p className="empty-state">No expenses yet. Add one in the Expenses tab!</p>
        ) : (
          <div className="expenses-list">
            {validExpenses.slice(0, 5).map((exp) => (
              <div key={exp.id} className="expense-item">
                <div>
                  <p className="expense-title">{exp.title}</p>
                  <p className="expense-category">{exp.category ? exp.category.name : 'Unknown'}</p>
                </div>
                <span className="expense-amount">-${exp.amount.toFixed(2)}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;