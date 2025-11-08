import React from 'react';
import './AboutUs.css';

function AboutUs() {
  return (
    <div className="about-wrapper">
      <div className="about-card">
        <div className="about-image">
          <img src="https://images.unsplash.com/photo-1556740749-887f6717d7e4?auto=format&fit=crop&w=900&q=80" alt="About MiniStore" />
        </div>
        <div className="about-content">
          <h2>About <span>MiniStore</span></h2>
          <p>
            At <strong>MiniStore</strong>, we believe shopping should be simple, stylish, and satisfying. 
            Our mission is to deliver a premium experience with hand-picked products that meet your everyday needs and aesthetic desires.
          </p>
          <p>
            From electronics to lifestyle goods, every item is curated with care. We pride ourselves on top-notch service, fast shipping, and customer happiness. 
            Join us on this journey of quality and trust.
          </p>
        </div>
      </div>
    </div>
  );
}

export default AboutUs;
