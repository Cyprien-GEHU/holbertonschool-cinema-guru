import "./movies.css";
import SearchBar from "../general/SearchBar";
import Input from "../general/Input";
import SelectInput from "../general/SelectInput";
import Tag from "./Tag";

const List_Genre = [
  "action",
  "drama",
  "comedy",
  "biography",
  "romance",
  "thriller",
  "war",
  "history",
  "sport",
  "sci-fi",
  "documentary",
  "crime",
  "fantasy",
];

const sortOption = [
  { label: "Latest", value: "latest" },
  { label: "Oldest", value: "oldest" },
  { label: "Highest Rated", value: "highestrated" },
  { label: "Lowest Rated", value: "lowestrated" },
];

export default function Filter({
  minYear,
  setMinYear,
  maxYear,
  setMaxYear,
  sort,
  setSort,
  genres,
  setGenres,
  title,
  setTitle,
}) {
  return (
    <div className="filter-container">
      <div className="input-filter">
        <SearchBar title={title} setTitle={setTitle} />
        <div className="input-line">
          <Input
            label="Min Date"
            type="number"
            value={minYear}
            setValue={setMinYear}
          />
          <Input
            label="Max Date"
            type="number"
            value={maxYear}
            setValue={setMaxYear}
          />
          <SelectInput
            label="sort:"
            value={sort}
            setValue={setSort}
            options={sortOption}
          />
        </div>
      </div>
      <ul className="genres-list">
        {List_Genre.map((genre) => (
          <Tag
            key={genre}
            genre={genre}
            filter={true}
            genres={genres}
            setGenres={setGenres}
          />
        ))}
      </ul>
    </div>
  );
}
