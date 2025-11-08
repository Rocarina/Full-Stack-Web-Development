import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Destinations API
export const getDestinations = async (filters = {}) => {
  const response = await api.get('/destinations', { params: filters });
  return response.data;
};

export const getDestination = async (id) => {
  const response = await api.get(`/destinations/${id}`);
  return response.data;
};

export const createDestination = async (data) => {
  const response = await api.post('/destinations', data);
  return response.data;
};

export const updateDestination = async (id, data) => {
  const response = await api.put(`/destinations/${id}`, data);
  return response.data;
};

export const deleteDestination = async (id) => {
  const response = await api.delete(`/destinations/${id}`);
  return response.data;
};

export const markAsVisited = async (id, visitedDate) => {
  const response = await api.patch(`/destinations/${id}/visit`, { visitedDate });
  return response.data;
};

export const getStats = async () => {
  const response = await api.get('/destinations/stats');
  return response.data;
};

export default api;