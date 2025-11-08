import React from 'react';
import './Header.css';

function Header({ user }) {
  return (
    <header className="header">
      <div className="header-content">
        <div className="header-left">
          <div className="logo-icon">
            <svg 
              width="24" 
              height="24" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2"
            >
              <path d="M20 12V8H6a2 2 0 0 1-2-2c0-1.1.9-2 2-2h12v4"/>
              <path d="M4 6v12c0 1.1.9 2 2 2h14v-4"/>
              <path d="M18 12a2 2 0 0 0-2 2c0 1.1.9 2 2 2h4v-4h-4z"/>
            </svg>
          </div>
          <h1 className="app-title">Expense Tracker</h1>
        </div>
        
        {user && user.totalBalance !== undefined && (
          <div className="balance-display">
            <svg 
              width="20" 
              height="20" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2"
            >
              <line x1="12" y1="1" x2="12" y2="23"/>
              <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
            </svg>
            <span className="balance-amount">
              ${user.totalBalance.toFixed(2)}
            </span>
          </div>
        )}
      </div>
    </header>
  );
}

export default Header;