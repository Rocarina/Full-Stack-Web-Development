import React from 'react';
import DestinationCard from './DestinationCard';
import './DestinationList.css';

function DestinationList({ 
  destinations, 
  onEdit, 
  onDelete, 
  onMarkVisited,
  filters,
  onFilterChange 
}) {
  return (
    <div className="list-container">
      <div className="list-header">
        <h2 className="list-title">🗺️ My Destinations</h2>
        <div className="list-filters">
          <select 
            className="filter-select" 
            value={filters.visited || ''} 
            onChange={(e) => onFilterChange('visited', e.target.value)}
          >
            <option value="">All Status</option>
            <option value="false">Not Visited</option>
            <option value="true">Visited</option>
          </select>

          <select 
            className="filter-select" 
            value={filters.priority || ''} 
            onChange={(e) => onFilterChange('priority', e.target.value)}
          >
            <option value="">All Priorities</option>
            <option value="High">High Priority</option>
            <option value="Medium">Medium Priority</option>
            <option value="Low">Low Priority</option>
          </select>

          <select 
            className="filter-select" 
            value={filters.category || ''} 
            onChange={(e) => onFilterChange('category', e.target.value)}
          >
            <option value="">All Categories</option>
            <option value="Beach">Beach</option>
            <option value="Mountain">Mountain</option>
            <option value="City">City</option>
            <option value="Adventure">Adventure</option>
            <option value="Cultural">Cultural</option>
            <option value="Historical">Historical</option>
            <option value="Nature">Nature</option>
            <option value="Other">Other</option>
          </select>
        </div>
      </div>

      {destinations.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">🌍</div>
          <h3>No destinations found</h3>
          <p>Start adding destinations to your travel bucket list!</p>
        </div>
      ) : (
        <div className="destinations-grid">
          {destinations.map(destination => (
            <DestinationCard
              key={destination._id}
              destination={destination}
              onEdit={onEdit}
              onDelete={onDelete}
              onMarkVisited={onMarkVisited}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default DestinationList;
