import "./dashboard.css";
import { useState, useEffect } from "react";
import MovieCard from "../../components/movies/MovieCard";
import axios from "axios";

export default function Favorites() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    async function fetch_fav() {
      try {
        const res = await axios.get("/api/titles/watchlater/");
        setMovies(res.data);
      } catch (err) {
        console.error(err);
      }
    }
    fetch_fav();
  }, []);

  return (
    <div className="WL-container">
      <h1>Movies to watch later</h1>
      {movies.length === 0 ? (
        <p>No movie to watch later.</p>
      ) : (
        <ul className="allMovies">
          {movies.map((movie) => (
            <MovieCard key={movie.imdbId} movie={movie} />
          ))}
        </ul>
      )}
    </div>
  );
}
