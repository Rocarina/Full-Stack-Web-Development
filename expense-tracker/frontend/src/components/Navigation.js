import React from 'react';
import './Navigation.css';

function Navigation({ activeTab, setActiveTab }) {
  const tabs = ['dashboard', 'categories', 'expenses', 'users'];

  return (
    <nav className="navigation">
      <div className="nav-content">
        <div className="nav-tabs">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`nav-tab ${activeTab === tab ? 'active' : ''}`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}

export default Navigation;