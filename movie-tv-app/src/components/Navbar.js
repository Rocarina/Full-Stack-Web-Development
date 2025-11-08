import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => (
  <nav className="navbar">
    <h2>CineStream</h2>
    <div className="nav-links">
      <Link to="/">Home</Link>
      <Link to="/movies">Movies</Link>
      <Link to="/tvshows">TV Shows</Link>
    </div>
  </nav>
);

export default Navbar;
