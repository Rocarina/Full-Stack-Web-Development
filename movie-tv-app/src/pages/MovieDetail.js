import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import "./movieDetail.css";

const MovieDetail = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        const res = await axios.get(`https://ghibliapi.vercel.app/films/${id}`);
        setMovie(res.data);
        setError(null);
      } catch (err) {
        console.error(err);
        setError("Failed to load movie details.");
      } finally {
        setLoading(false);
      }
    };

    fetchMovie();
  }, [id]);

  if (loading) return <div className="detail-container">Loading movie details...</div>;
  if (error) return <div className="detail-container error">{error}</div>;

  return (
    <div className="detail-container">
      <div className="detail-card">
        <img
          src={movie.image || "/placeholder.jpg"}
          alt={movie.title}
          onError={(e) => (e.target.src = "/placeholder.jpg")}
        />
        <div className="detail-info">
          <h2>{movie.title}</h2>
          <p><strong>Director:</strong> {movie.director}</p>
          <p><strong>Producer:</strong> {movie.producer}</p>
          <p><strong>Release Date:</strong> {movie.release_date}</p>
          <p><strong>Runtime:</strong> {movie.running_time} minutes</p>
          <p><strong>Rating:</strong> ★ {movie.rt_score}</p>
          <p><strong>Description:</strong> {movie.description}</p>
        </div>
      </div>
    </div>
  );
};

export default MovieDetail;
