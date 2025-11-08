import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Stats from './components/Stats';
import DestinationForm from './components/DestinationForm';
import DestinationList from './components/DestinationList';
import {
  getDestinations,
  createDestination,
  updateDestination,
  deleteDestination,
  markAsVisited,
  getStats
} from './services/api';
import './App.css';

function App() {
  const [destinations, setDestinations] = useState([]);
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);
  const [editingDestination, setEditingDestination] = useState(null);
  const [filters, setFilters] = useState({
    visited: '',
    priority: '',
    category: ''
  });

  useEffect(() => {
    fetchDestinations();
    fetchStats();
  }, [filters]);

  const fetchDestinations = async () => {
    try {
      setLoading(true);
      const cleanFilters = Object.fromEntries(
        Object.entries(filters).filter(([_, value]) => value !== '')
      );
      const data = await getDestinations(cleanFilters);
      setDestinations(data.data);
    } catch (error) {
      console.error('Error fetching destinations:', error);
      alert('Failed to fetch destinations');
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const data = await getStats();
      setStats(data.data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const handleCreate = async (formData) => {
    try {
      await createDestination(formData);
      fetchDestinations();
      fetchStats();
      alert('Destination added successfully! 🎉');
    } catch (error) {
      console.error('Error creating destination:', error);
      alert('Failed to create destination');
    }
  };

  const handleUpdate = async (formData) => {
    try {
      await updateDestination(editingDestination._id, formData);
      setEditingDestination(null);
      fetchDestinations();
      fetchStats();
      alert('Destination updated successfully! ✅');
    } catch (error) {
      console.error('Error updating destination:', error);
      alert('Failed to update destination');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this destination?')) {
      try {
        await deleteDestination(id);
        fetchDestinations();
        fetchStats();
        alert('Destination deleted successfully! 🗑️');
      } catch (error) {
        console.error('Error deleting destination:', error);
        alert('Failed to delete destination');
      }
    }
  };

  const handleMarkVisited = async (id) => {
    try {
      await markAsVisited(id, new Date());
      fetchDestinations();
      fetchStats();
      alert('Destination marked as visited! ✅');
    } catch (error) {
      console.error('Error marking as visited:', error);
      alert('Failed to mark as visited');
    }
  };

  const handleEdit = (destination) => {
    setEditingDestination(destination);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditingDestination(null);
  };

  const handleFilterChange = (filterName, value) => {
    setFilters(prev => ({
      ...prev,
      [filterName]: value
    }));
  };

  const navStats = {
    total: stats.totalDestinations || 0,
    visited: stats.visitedDestinations || 0,
    pending: stats.unvisitedDestinations || 0
  };

  return (
    <div className="app">
      <div className="app-header">
        <Navbar stats={navStats} />
      </div>

      <div className="app-content">
        <div className="container">
          <Stats stats={stats} />
          
          <DestinationForm
            onSubmit={editingDestination ? handleUpdate : handleCreate}
            editingDestination={editingDestination}
            onCancel={handleCancelEdit}
          />

          {loading ? (
            <div className="loading">Loading destinations...</div>
          ) : (
            <DestinationList
              destinations={destinations}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onMarkVisited={handleMarkVisited}
              filters={filters}
              onFilterChange={handleFilterChange}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default App;