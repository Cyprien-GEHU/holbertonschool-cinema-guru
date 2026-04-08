import "./dashboard.css";
import { useState, useEffect } from "react";
import MovieCard from "../../components/movies/MovieCard";
import axios from "axios";

export default function Favorites() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    async function fetch_fav() {
      try {
        const res = await axios.get("/api/titles/favorite/");
        const data = Array.isArray(res.data) ? res.data : [];
        setMovies(data);
      } catch (err) {
        console.error(err);
        setMovies([]);
      }
    }
    fetch_fav();
  }, []);

  return (
    <div className="favorites-container">
          <h1>Movies you like</h1>
          {movies.length === 0 ? (
            <p>No favorite movies yet.</p>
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
