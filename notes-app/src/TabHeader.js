import React from 'react';

function TabHeader({ activeTab, setActiveTab }) {
  return (
    <div className="tabs">
      <button
        className={activeTab === 'active' ? 'active' : ''}
        onClick={() => setActiveTab('active')}
      >
        Notes
      </button>
      <button
        className={activeTab === 'deleted' ? 'active' : ''}
        onClick={() => setActiveTab('deleted')}
      >
        Deleted
      </button>
    </div>
  );
}

export default TabHeader;
