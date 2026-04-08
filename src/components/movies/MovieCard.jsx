import "./movies.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faClockFour, faStar } from "@fortawesome/free-solid-svg-icons";
import axios from "axios";
import { useState, useEffect } from "react";

export default function MovieCard({ movie }) {
  const [isFavorite, setIsFavorite] = useState(false);
  const [isWatchLater, setIsWatchLater] = useState(false);

  useEffect(() => {
    async function fetch_data() {
      try {
        const favResponse = await axios.get("/api/titles/favorite/");
        const watchResponse = await axios.get("/api/titles/watchlater");

        const listFav = Array.isArray(favResponse.data) ? favResponse.data : [];
        const listWL = Array.isArray(watchResponse.data) ? watchResponse.data : [];

        setIsFavorite(listFav.some((mov) => mov.imdbId === movie.imdbId));
        setIsWatchLater(listWL.some((mov) => mov.imdbId === movie.imdbId));
      } catch (err) {
        console.error("Impossible de récupérer les favoris / watch later :", err.response?.data || err);
        setIsFavorite(false);
        setIsWatchLater(false);
      }
    }
    fetch_data();
  }, [movie.imdbId]);

  async function handleClick(type) {
    try {
      const isState = type === "favorite" ? isFavorite : isWatchLater;
      const setState = type === "favorite" ? setIsFavorite : setIsWatchLater;


      if (isState) {
        await axios.delete(`/api/titles/${type}/${movie.imdbId}`);
        setState(false);
      } else {
        await axios.post(`/api/titles/${type}/${movie.imdbId}`);
        setState(true);
      }
    } catch (err) {
      console.error(err);
    }
  }
  return (
    <li className="list-movies">
      <div className="movie-icons">
        <FontAwesomeIcon
          icon={faStar}
          className={isFavorite ? "star-icon" : ""}
          onClick={() => handleClick("favorite")}
        />
        <FontAwesomeIcon
          icon={faClockFour}
          className={isWatchLater ? "clock-icon" : ""}
          onClick={() => handleClick("watchlater")}
        />
      </div>
      <div className="title">
        <h3 className="movieTitle">{movie.title}</h3>
      </div>
      <div className="synopsis">
        <p className="movieText">{movie.synopsis}</p>
      </div>
      <div className="movie-genre">
        {movie.genres && movie.genres?.map((genre) => (
          <span key={genre} className="genre">
            {genre}
          </span>
        ))}
      </div>
    </li>
  );
}
