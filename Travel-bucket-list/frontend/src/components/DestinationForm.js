import React, { useState, useEffect } from 'react';
import './DestinationForm.css';

function DestinationForm({ onSubmit, editingDestination, onCancel }) {
  const [formData, setFormData] = useState({
    name: '',
    country: '',
    description: '',
    estimatedBudget: '',
    currency: 'USD',
    priority: 'Medium',
    category: 'Other',
    bestTimeToVisit: '',
    notes: '',
    tags: ''
  });

  useEffect(() => {
    if (editingDestination) {
      setFormData({
        name: editingDestination.name || '',
        country: editingDestination.country || '',
        description: editingDestination.description || '',
        estimatedBudget: editingDestination.estimatedBudget || '',
        currency: editingDestination.currency || 'USD',
        priority: editingDestination.priority || 'Medium',
        category: editingDestination.category || 'Other',
        bestTimeToVisit: editingDestination.bestTimeToVisit || '',
        notes: editingDestination.notes || '',
        tags: editingDestination.tags?.join(', ') || ''
      });
    }
  }, [editingDestination]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const dataToSubmit = {
      ...formData,
      tags: formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag)
    };
    onSubmit(dataToSubmit);
    if (!editingDestination) {
      setFormData({
        name: '',
        country: '',
        description: '',
        estimatedBudget: '',
        currency: 'USD',
        priority: 'Medium',
        category: 'Other',
        bestTimeToVisit: '',
        notes: '',
        tags: ''
      });
    }
  };

  return (
    <div className="form-container">
      <h2 className="form-title">
        {editingDestination ? '✏️ Edit Destination' : '➕ Add New Destination'}
      </h2>
      <form onSubmit={handleSubmit} className="destination-form">
        <div className="form-group">
          <label>Name <span className="required">*</span></label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            placeholder="e.g., Eiffel Tower"
          />
        </div>

        <div className="form-group">
          <label>Country <span className="required">*</span></label>
          <input
            type="text"
            name="country"
            value={formData.country}
            onChange={handleChange}
            required
            placeholder="e.g., France"
          />
        </div>

        <div className="form-group">
          <label>Category <span className="required">*</span></label>
          <select name="category" value={formData.category} onChange={handleChange}>
            <option value="Beach">Beach 🏖️</option>
            <option value="Mountain">Mountain 🏔️</option>
            <option value="City">City 🏙️</option>
            <option value="Adventure">Adventure 🎒</option>
            <option value="Cultural">Cultural 🎭</option>
            <option value="Historical">Historical 🏛️</option>
            <option value="Nature">Nature 🌿</option>
            <option value="Other">Other ✨</option>
          </select>
        </div>

        <div className="form-group">
          <label>Priority <span className="required">*</span></label>
          <select name="priority" value={formData.priority} onChange={handleChange}>
            <option value="High">High 🔴</option>
            <option value="Medium">Medium 🟡</option>
            <option value="Low">Low 🟢</option>
          </select>
        </div>

        <div className="form-group">
          <label>Budget <span className="required">*</span></label>
          <input
            type="number"
            name="estimatedBudget"
            value={formData.estimatedBudget}
            onChange={handleChange}
            required
            placeholder="2000"
            min="0"
          />
        </div>

        <div className="form-group">
          <label>Currency</label>
          <select name="currency" value={formData.currency} onChange={handleChange}>
            <option value="USD">USD 💵</option>
            <option value="EUR">EUR 💶</option>
            <option value="GBP">GBP 💷</option>
            <option value="INR">INR 💴</option>
            <option value="AUD">AUD 🪙</option>
            <option value="CAD">CAD 🍁</option>
            <option value="JPY">JPY 💹</option>
          </select>
        </div>

        <div className="form-group form-group-full">
          <label>Description <span className="required">*</span></label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
            placeholder="Describe this amazing destination..."
          />
        </div>

        <div className="form-group">
          <label>Best Time to Visit</label>
          <input
            type="text"
            name="bestTimeToVisit"
            value={formData.bestTimeToVisit}
            onChange={handleChange}
            placeholder="e.g., April to June"
          />
        </div>

        <div className="form-group">
          <label>Tags (comma separated)</label>
          <input
            type="text"
            name="tags"
            value={formData.tags}
            onChange={handleChange}
            placeholder="romantic, architecture, food"
          />
        </div>

        <div className="form-group form-group-full">
          <label>Notes</label>
          <textarea
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            placeholder="Additional notes about this destination..."
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn-primary">
            {editingDestination ? '✨ Update Destination' : '🌟 Add Destination'}
          </button>
          {editingDestination && (
            <button type="button" className="btn-secondary" onClick={onCancel}>
              ❌ Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default DestinationForm;