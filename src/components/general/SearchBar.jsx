import "./general.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSearch } from "@fortawesome/free-solid-svg-icons";

export default function SearchBar({ title, setTitle }) {
  const handleInput = (event) => setTitle(event.target.value);

  return (
    <div className="Search-bar">
      <FontAwesomeIcon icon={faSearch} className="search-icon" />
      <input
        type="text"
        placeholder="Search Movies"
        value={title}
        onChange={handleInput}
      />
    </div>
  );
}
