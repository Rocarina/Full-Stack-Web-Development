import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "./movie.css";

const Movies = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        setLoading(true);
        const res = await axios.get("https://ghibliapi.vercel.app/films");
        setMovies(Array.isArray(res.data) ? res.data : []);
        setError(null);
      } catch (err) {
        console.error(err);
        setError("Failed to load movies. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, []);

  if (loading) {
    return (
      <div className="movies-page">
        <h2>All Movies</h2>
        <div className="loading">Loading movies...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="movies-page">
        <h2>All Movies</h2>
        <div className="error">
          <p>{error}</p>
          <button onClick={() => window.location.reload()}>Retry</button>
        </div>
      </div>
    );
  }

  return (
    <div className="movies-page">
      <h2>All Movies </h2>
      <div className="grid">
        {movies.map((movie) => (
          <Link key={movie.id} to={`/movies/${movie.id}`} className="movie-card">
            <img
              src={movie.image || "/placeholder.jpg"}
              alt={movie.title}
              onError={(e) => (e.target.src = "/placeholder.jpg")}
            />
            <div className="info">
              <h3>{movie.title}</h3>
              <p>{movie.release_date} · {movie.running_time} min</p>
              <span>★ {movie.rt_score}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Movies;
