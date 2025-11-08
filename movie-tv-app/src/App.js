import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Movies from './pages/Movies';
import MovieDetail from './pages/MovieDetail';
import TVShows from './pages/TVShows';
import TVShowDetail from './pages/TVShowDetail';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movies" element={<Movies />} />
        <Route path="/movies/:id" element={<MovieDetail />} />
        <Route path="/tvshows" element={<TVShows />} />
        <Route path="/tvshows/:id" element={<TVShowDetail />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
