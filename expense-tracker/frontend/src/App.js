import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Navigation from './components/Navigation';
import Dashboard from './components/Dashboard';
import Categories from './components/Categories';
import Expenses from './components/Expenses';
import UserManagement from './components/UserManagement';
import './App.css';

const API_BASE = 'http://localhost:5000/api';

function App() {
  const [userId, setUserId] = useState(null);
  const [user, setUser] = useState(null);
  const [allUsers, setAllUsers] = useState([]);
  const [categories, setCategories] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    initializeApp();
  }, []);

  const initializeApp = async () => {
    setLoading(true);
    setError('');
    
    try {
      await fetchAllUsers();
      const userIdResult = await ensureUserExists();
      
      if (userIdResult) {
        await fetchAllData(userIdResult);
      } else {
        setError('Could not connect to backend. Please make sure your backend server is running on port 5000.');
      }
    } catch (err) {
      console.error('Initialization error:', err);
      setError('Failed to initialize app. Check console for details.');
    }
    
    setLoading(false);
  };

  const fetchAllUsers = async () => {
    try {
      const res = await fetch(`${API_BASE}/users`);
      if (res.ok) {
        const data = await res.json();
        setAllUsers(Array.isArray(data) ? data : []);
        return data;
      }
      return [];
    } catch (error) {
      console.error('Error fetching all users:', error);
      return [];
    }
  };

  const ensureUserExists = async () => {
    try {
      const users = await fetchAllUsers();
      
      if (users.length > 0) {
        const firstUser = users[0];
        setUserId(firstUser.id);
        setUser(firstUser);
        console.log('User found:', firstUser);
        return firstUser.id;
      } else {
        console.log('No users found, creating default user...');
        const createRes = await fetch(`${API_BASE}/users`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: 'Default User',
            totalBalance: 10000
          })
        });

        if (createRes.ok) {
          const newUser = await createRes.json();
          console.log('User created:', newUser);
          setUserId(newUser.id);
          setUser(newUser);
          await fetchAllUsers();
          return newUser.id;
        }
      }
      return null;
    } catch (error) {
      console.error('Error ensuring user exists:', error);
      return null;
    }
  };

  const switchUser = async (newUserId) => {
    try {
      console.log('Switching to user:', newUserId);
      
      // Clear existing data first
      setCategories([]);
      setExpenses([]);
      
      const res = await fetch(`${API_BASE}/users/${newUserId}`);
      if (res.ok) {
        const userData = await res.json();
        setUserId(newUserId);
        setUser(userData);
        
        // Fetch new user's data
        await fetchAllData(newUserId);
      }
    } catch (error) {
      console.error('Error switching user:', error);
    }
  };

  const fetchAllData = async (userIdParam) => {
    const targetUserId = userIdParam || userId;
    
    if (!targetUserId) {
      console.error('No userId available for fetching data');
      return;
    }
    
    console.log('Fetching all data for userId:', targetUserId);
    
    await Promise.all([
      fetchCategories(targetUserId),
      fetchExpenses(targetUserId)
    ]);
  };

  const fetchCategories = async (userIdParam) => {
    const targetUserId = userIdParam || userId;
    
    if (!targetUserId) {
      console.error('No userId for fetching categories');
      setCategories([]);
      return;
    }
    
    try {
      console.log('Fetching categories for userId:', targetUserId);
      const res = await fetch(`${API_BASE}/categories/${targetUserId}`);
      if (res.ok) {
        const data = await res.json();
        console.log('Categories fetched:', data);
        setCategories(Array.isArray(data) ? data : []);
      } else {
        console.error('Failed to fetch categories, status:', res.status);
        setCategories([]);
      }
    } catch (error) {
      console.error('Error fetching categories:', error);
      setCategories([]);
    }
  };

  const fetchExpenses = async (userIdParam) => {
    const targetUserId = userIdParam || userId;
    
    if (!targetUserId) {
      console.error('No userId for fetching expenses');
      setExpenses([]);
      return;
    }
    
    try {
      console.log('Fetching expenses for userId:', targetUserId);
      const res = await fetch(`${API_BASE}/expenses/user/${targetUserId}`);
      if (res.ok) {
        const data = await res.json();
        console.log('Expenses fetched:', data);
        setExpenses(Array.isArray(data) ? data : []);
      } else {
        console.error('Failed to fetch expenses, status:', res.status);
        setExpenses([]);
      }
    } catch (error) {
      console.error('Error fetching expenses:', error);
      setExpenses([]);
    }
  };

  const refreshData = async () => {
    console.log('Refreshing data...');
    
    if (userId) {
      await fetchAllData(userId);
      await fetchAllUsers();
      
      try {
        const res = await fetch(`${API_BASE}/users/${userId}`);
        if (res.ok) {
          const data = await res.json();
          setUser(data);
        }
      } catch (error) {
        console.error('Error refreshing user:', error);
      }
    }
  };

  if (loading) {
    return (
      <div className="app">
        <div className="loading-screen">
          <div className="loading-spinner"></div>
          <p>Loading your expense tracker...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="app">
        <div className="error-screen">
          <h2>Connection Error</h2>
          <p>{error}</p>
          <button onClick={initializeApp} className="btn-retry">
            Retry Connection
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <Header user={user} />
      <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <div className="container">
        {activeTab === 'dashboard' && (
          <Dashboard 
            categories={categories} 
            expenses={expenses} 
          />
        )}
        
        {activeTab === 'categories' && (
          <Categories 
            categories={categories} 
            userId={userId}
            onRefresh={refreshData}
          />
        )}
        
        {activeTab === 'expenses' && (
          <Expenses 
            expenses={expenses} 
            categories={categories}
            userId={userId}
            onRefresh={refreshData}
          />
        )}

        {activeTab === 'users' && (
          <UserManagement 
            allUsers={allUsers}
            currentUser={user}
            onUserSwitch={switchUser}
            onRefresh={refreshData}
          />
        )}
      </div>
    </div>
  );
}

export default App;