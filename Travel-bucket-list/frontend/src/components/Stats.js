import React from 'react';
import './Stats.css';

function Stats({ stats }) {
  return (
    <div className="stats-container">
      <div className="stat-card primary">
        <div className="stat-icon">🗺️</div>
        <div className="stat-number">{stats.totalDestinations || 0}</div>
        <div className="stat-label">Total Destinations</div>
      </div>
      
      <div className="stat-card success">
        <div className="stat-icon">✅</div>
        <div className="stat-number">{stats.visitedDestinations || 0}</div>
        <div className="stat-label">Visited</div>
      </div>
      
      <div className="stat-card warning">
        <div className="stat-icon">⏳</div>
        <div className="stat-number">{stats.unvisitedDestinations || 0}</div>
        <div className="stat-label">To Visit</div>
      </div>
      
      <div className="stat-card info">
        <div className="stat-icon">💰</div>
        <div className="stat-number">${stats.totalEstimatedBudget?.toLocaleString() || 0}</div>
        <div className="stat-label">Total Budget</div>
      </div>
    </div>
  );
}

export default Stats;