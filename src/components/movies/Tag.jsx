import { useState } from "react";
import "./movies.css";

export default function Tag({ genre, filter, genres = [], setGenres }) {
  const [selected, setSelected] = useState(false);

  function handleTag() {
    if (selected) {
      setGenres(genres.filter((gen) => gen !== genre));
      setSelected(false);
    } else {
      setGenres([...genres, genre]);
      setSelected(true);
    }
  }
  return (
    <li
      className={`tag-items ${selected ? "selected-item" : ""} ${filter ? "filter" : ""}`}
      onClick={handleTag}
    >
      {genre}
    </li>
  );
}
