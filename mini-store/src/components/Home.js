import React from 'react';
import './Home.css';

function Home() {
  return (
    <div className="home">
      <div className="home-overlay">
        <div className="home-card">
          <h1>Welcome to <span>MiniStore</span></h1>
          <p>Your one-stop destination for vibrant and amazing products!</p>
          <button className="shop-btn">Shop Now</button>
        </div>
      </div>
    </div>
  );
}

export default Home;
