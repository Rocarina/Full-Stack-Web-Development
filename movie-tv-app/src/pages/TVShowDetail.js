import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import "./movieDetail.css"; // reuse same styling for consistency

const TVShowDetail = () => {
  const { id } = useParams();
  const [show, setShow] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchShow = async () => {
      try {
        const res = await axios.get(`https://api.tvmaze.com/shows/${id}`);
        setShow(res.data);
        setError(null);
      } catch (err) {
        console.error(err);
        setError("Failed to load TV show details.");
      } finally {
        setLoading(false);
      }
    };

    fetchShow();
  }, [id]);

  if (loading) return <div className="detail-container">Loading TV show details...</div>;
  if (error) return <div className="detail-container error">{error}</div>;

  return (
    <div className="detail-container">
      <div className="detail-card">
        <img
          src={show.image?.original || "/placeholder.jpg"}
          alt={show.name}
          onError={(e) => (e.target.src = "/placeholder.jpg")}
        />
        <div className="detail-info">
          <h2>{show.name}</h2>
          <p><strong>Language:</strong> {show.language}</p>
          <p><strong>Genres:</strong> {show.genres.join(", ")}</p>
          <p><strong>Premiered:</strong> {show.premiered}</p>
          <p><strong>Rating:</strong> ★ {show.rating.average || "N/A"}</p>
          <p><strong>Summary:</strong></p>
          <div dangerouslySetInnerHTML={{ __html: show.summary }} />
        </div>
      </div>
    </div>
  );
};

export default TVShowDetail;
