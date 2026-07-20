// MovieDetails.jsx
import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";

const MovieDetails = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [cast, setCast] = useState([]);
  const [similar, setSimilar] = useState([]);
  const [videos, setVideos] = useState([]);

  useEffect(() => {
    fetchMovieDetails();
    fetchCast();
    fetchSimilar();
    fetchVideos();
  }, [id]);

  const fetchMovieDetails = async () => {
    const res = await fetch(
      `https://api.themoviedb.org/3/movie/${id}?language=en-US`,
      options,
    );
    const data = await res.json();
    setMovie(data);
  };

  const fetchCast = async () => {
    const res = await fetch(
      `https://api.themoviedb.org/3/movie/${id}/credits?language=en-US`,
      options,
    );
    const data = await res.json();
    setCast(data.cast.slice(0, 10));
  };

  const fetchSimilar = async () => {
    const res = await fetch(
      `https://api.themoviedb.org/3/movie/${id}/similar?language=en-US&page=1`,
      options,
    );
    const data = await res.json();
    setSimilar(data.results.slice(0, 12));
  };

  const fetchVideos = async () => {
    const res = await fetch(
      `https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`,
      options,
    );
    const data = await res.json();
    setVideos(data.results);
  };

  if (!movie) return <div className="spinner">Loading...</div>;

  return (
    <div className="movie-details">
      <div
        className="movie-backdrop"
        style={{
          backgroundImage: `url(https://image.tmdb.org/t/p/original${movie.backdrop_path})`,
        }}
      >
        <div className="movie-info">
          <h1>{movie.title}</h1>
          <div className="meta">
            <span>{movie.release_date?.split("-")[0]}</span>
            <span>{movie.runtime} min</span>
            <span>⭐ {movie.vote_average.toFixed(1)}</span>
          </div>
          <p className="overview">{movie.overview}</p>
          <div className="genres">
            {movie.genres.map((genre) => (
              <span key={genre.id} className="genre-tag">
                {genre.name}
              </span>
            ))}
          </div>
          <Link to={`/player/${id}`} className="play-btn">
            ▶ Play
          </Link>
        </div>
      </div>

      {/* Cast Section */}
      <div className="cast-section">
        <h2>Cast</h2>
        <div className="cast-list">
          {cast.map((person) => (
            <div key={person.id} className="cast-card">
              <img
                src={`https://image.tmdb.org/t/p/w200${person.profile_path}`}
              />
              <p>{person.name}</p>
              <small>{person.character}</small>
            </div>
          ))}
        </div>
      </div>

      {/* Similar Movies */}
      <div className="similar-section">
        <h2>Similar Movies</h2>
        <div className="card-list">
          {similar.map((movie) => (
            <Link to={`/details/${movie.id}`} key={movie.id}>
              <img
                src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
              />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};
export default MovieDetails;
