import React from 'react';
import './DestinationCard.css';

function DestinationCard({ destination, onEdit, onDelete, onMarkVisited }) {
  if (!destination) {
    return null;
  }

  const priorityClass = `badge badge-${destination.priority?.toLowerCase() || 'medium'}`;
  
  // Category emoji mapping
  const categoryEmojis = {
    'Beach': '🏖️',
    'Mountain': '🏔️',
    'City': '🏙️',
    'Adventure': '🎒',
    'Cultural': '🎭',
    'Historical': '🏛️',
    'Nature': '🌿',
    'Other': '✨'
  };
  
  const categoryEmoji = categoryEmojis[destination.category] || '✨';
  
  return (
    <div className="destination-card">
      <div className="card-image">
        {categoryEmoji}
      </div>
      <div className="card-content">
        {destination.visited && destination.visitedDate && (
          <div className="visited-badge">
            ✅ Visited on {new Date(destination.visitedDate).toLocaleDateString()}
          </div>
        )}
        
        <div className="card-header">
          <div>
            <h3 className="card-title">{destination.name || 'Unnamed Destination'}</h3>
            <p className="card-country">📍 {destination.country || 'Unknown'}</p>
          </div>
          <span className={priorityClass}>{destination.priority || 'Medium'}</span>
        </div>

        <p className="card-description">{destination.description || 'No description available'}</p>

        <div className="card-details">
          <div className="card-detail">
            <span className="card-detail-icon">💰</span>
            <div>
              <div className="card-detail-label">Budget</div>
              <div className="card-detail-value">
                {destination.currency || 'USD'} {destination.estimatedBudget?.toLocaleString() || '0'}
              </div>
            </div>
          </div>
          
          <div className="card-detail">
            <span className="card-detail-icon">🏷️</span>
            <div>
              <div className="card-detail-label">Category</div>
              <div className="card-detail-value">{destination.category || 'Other'}</div>
            </div>
          </div>

          {destination.bestTimeToVisit && (
            <div className="card-detail">
              <span className="card-detail-icon">📅</span>
              <div>
                <div className="card-detail-label">Best Time</div>
                <div className="card-detail-value">{destination.bestTimeToVisit}</div>
              </div>
            </div>
          )}
        </div>

        {destination.tags && destination.tags.length > 0 && (
          <div className="card-tags">
            {destination.tags.map((tag, index) => (
              <span key={index} className="card-tag">#{tag}</span>
            ))}
          </div>
        )}

        <div className="card-actions">
          {!destination.visited && (
            <button 
              className="btn-secondary" 
              onClick={() => onMarkVisited(destination._id)}
            >
              ✓ Mark Visited
            </button>
          )}
          <button 
            className="btn-warning" 
            onClick={() => onEdit(destination)}
          >
            ✏️ Edit
          </button>
          <button 
            className="btn-danger" 
            onClick={() => onDelete(destination._id)}
          >
            🗑️ Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default DestinationCard;