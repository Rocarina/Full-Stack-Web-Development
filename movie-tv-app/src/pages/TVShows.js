import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "./tvshows.css";

const TVShows = () => {
  const [shows, setShows] = useState([]);

  useEffect(() => {
    axios.get("https://api.tvmaze.com/shows").then((res) => {
      setShows(res.data.slice(0, 30));
    });
  }, []);

  return (
    <div className="tvshows-page">
      <h2>All TV Shows</h2>
      <div className="tvshow-grid">
        {shows.map((show) => (
          <Link key={show.id} to={`/tvshows/${show.id}`} className="tvshow-card">
            <div className="tvshow-image">
              <img
                src={show.image?.medium || "/placeholder.jpg"}
                alt={show.name}
              />
            </div>
            <div className="tvshow-info">
              <h3>{show.name}</h3>
              <p>{show.language} · {show.premiered?.split("-")[0]}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default TVShows;
