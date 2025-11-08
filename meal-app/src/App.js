// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import AllMeals from './pages/AllMeals';
import MealDetail from './pages/MealDetail';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/meals" element={<AllMeals />} />
        <Route path="/meal/:id" element={<MealDetail />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
