import "./navigation.css";
import Activity from "../Activity";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faClockFour } from "@fortawesome/free-solid-svg-icons";
import { faStar, faFolder } from "@fortawesome/free-solid-svg-icons";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Sidebar({ username, small, setSmall, activities = [] }) {
  const [selected, setSelected] = useState("Home");
  const navigate = useNavigate();

  function setPage(pageName) {
    setSelected(pageName);
    if (pageName === "Home") navigate("/home");
    else if (pageName === "Favorites") navigate("/favorites");
    else if (pageName === "Watch Later") navigate("/watchlater");
  }

  return (
    <nav
      className={`sidebar-nav ${small ? "sidebar-sm" : "sidebar-l"}`}
      onMouseEnter={() => setSmall(false)}
      onMouseLeave={() => setSmall(true)}
    >
      <ul className="sidebar-list">
        <li
          className={`sidebar-item ${selected === "Home" ? "sidebar-item-selected" : ""}`}
          onClick={() => setPage("Home")}
        >
          <FontAwesomeIcon icon={faFolder} />
          <span className="sidebar-text"> Home </span>
        </li>
        <li
          className={`sidebar-item ${selected === "Favorites" ? "sidebar-item-selected" : ""}`}
          onClick={() => setPage("Favorites")}
        >
          <FontAwesomeIcon icon={faStar} />
          <span className="sidebar-text"> Favorites </span>
        </li>
        <li
          className={`sidebar-item ${selected === "Watch Later" ? "sidebar-item-selected" : ""}`}
          onClick={() => setPage("Watch Later")}
        >
          <FontAwesomeIcon icon={faClockFour} />
          <span className="sidebar-text"> Watch Later </span>
        </li>
      </ul>
      <div className={`sidebar-activities ${small ? "sidebar-hidden" : ""}`}>
        <h2>Latest Activities</h2>
        <ul className="movie-list">
          {activities.slice(0, 10).map((act, index) => (
            <Activity
              key={index}
              username={act.user?.username || username}
              movieTitle={act.title?.title || act.movieTitle}
              activityType={act.activityType}
            />
          ))}
        </ul>
      </div>
    </nav>
  );
}
