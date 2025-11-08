import React from 'react';
import './Navbar.css';

function Navbar({ stats }) {
  return (
    <nav className="navbar">
      <div className="navbar-content">
        <div className="navbar-brand">
          <span className="navbar-icon">🌍</span>
          <h1>Travel Bucket List</h1>
        </div>
        <div className="navbar-stats">
          <div className="navbar-stat">
            <span className="navbar-stat-number">{stats.total || 0}</span>
            <span className="navbar-stat-label">Total</span>
          </div>
          <div className="navbar-stat">
            <span className="navbar-stat-number">{stats.visited || 0}</span>
            <span className="navbar-stat-label">Visited</span>
          </div>
          <div className="navbar-stat">
            <span className="navbar-stat-number">{stats.pending || 0}</span>
            <span className="navbar-stat-label">Pending</span>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;