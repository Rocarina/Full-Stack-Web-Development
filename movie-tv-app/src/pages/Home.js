import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "./home.css";

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [shows, setShows] = useState([]);

  useEffect(() => {
    axios.get("https://ghibliapi.vercel.app/films").then((res) => setMovies(res.data.slice(0, 4)));
    axios.get("https://api.tvmaze.com/shows").then((res) => setShows(res.data.slice(0, 4)));
  }, []);

  return (
    <div className="home-page">
      <header className="intro">
        <h1>CineStream</h1>
        <p>Discover movies and shows that spark your imagination.</p>
      </header>

      <section>
        <h2>Top Movies</h2>
        <div className="card-grid">
          {movies.map((movie) => (
            <Link key={movie.id} to={`/movies/${movie.id}`} className="card">
              <img src={movie.image} alt={movie.title} />
              <div className="card-info">
                <h3>{movie.title}</h3>
                <p>{movie.release_date}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <h2>Top TV Shows</h2>
        <div className="card-grid">
          {shows.map((show) => (
            <Link key={show.id} to={`/tvshows/${show.id}`} className="card">
              <img src={show.image?.medium} alt={show.name} />
              <div className="card-info">
                <h3>{show.name}</h3>
                <p>{show.language}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
