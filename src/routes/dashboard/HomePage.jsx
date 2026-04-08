import "./dashboard.css";
import { useState, useEffect } from "react";
import MovieCard from "../../components/movies/MovieCard";
import Filter from "../../components/movies/Filter";
import Button from "../../components/general/Button";
import axios from "axios";

export default function HomePage() {
  const [movies, setMovies] = useState([]);
  const [minYear, setMinYear] = useState(1970);
  const [maxYear, setMaxYear] = useState(2022);
  const [genres, setGenres] = useState([]);
  const [sort, setSort] = useState("");
  const [title, setTitle] = useState("");
  const [page, setPage] = useState(1);

  async function loadMovies(pageNum = 1, append = false) {
    try {
      const params = {
        minYear,
        maxYear,
        genres,
        sort,
        title,
        page: pageNum,
      };

      const res = await axios.get("/api/titles/advancedsearch", { params });
      const titlesArray = Array.isArray(res.data.titles) ? res.data.titles : [];

      if (append) {
        setMovies((prev) => [...prev, ...titlesArray]);
      } else {
        setMovies(titlesArray);
      }
    } catch (err) {
      console.error("Erreur lors du chargement des films :", err.response?.data || err);
      setMovies([]);
    }
  }

  useEffect(() => {
  async function loadMovies(pageNum = 1, append = false) {
    try {
      const params = { minYear, maxYear, genres, sort, title, page: pageNum };
      const res = await axios.get("/api/titles/advancedsearch", { params });

      // Vérifie que res.data.titles existe et est un tableau
      const data = Array.isArray(res.data?.titles) ? res.data.titles : [];

      if (append) {
        setMovies(prev => [...prev, ...data]);
      } else {
        setMovies(data);
      }
    } catch (err) {
      console.error("Erreur lors du chargement des films :", err.response?.data || err);
      if (!append) setMovies([]); // fallback vide
    }
  }

  setPage(1);
  loadMovies(1, false);
}, [minYear, maxYear, genres, sort, title]);

  function handleMore() {
    const nextPage = page + 1;
    loadMovies(nextPage, true);
    setPage(nextPage);
  }

  return (
    <div className="homepage-container">
      <Filter
        minYear={minYear}
        setMinYear={setMinYear}
        maxYear={maxYear}
        setMaxYear={setMaxYear}
        genres={genres}
        setGenres={setGenres}
        sort={sort}
        setSort={setSort}
        title={title}
        setTitle={setTitle}
      />

      {movies.length === 0 ? (
        <p>Aucun film trouvé pour le moment.</p>
      ) : (
        <ul className="allMovies">
          {movies.map((movie) => (
            <MovieCard key={movie.imdbId} movie={movie} />
          ))}
        </ul>
      )}

      <Button label="Load More..." onClick={handleMore} className="load" />
    </div>
  );
}