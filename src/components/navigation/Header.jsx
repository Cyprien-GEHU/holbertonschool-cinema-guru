import axios from "axios";
import Button from "../general/Button";
import "./navigation.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faRightFromBracket } from "@fortawesome/free-solid-svg-icons";

export default function Header({ userUsername, setIsLoggedIn }) {
  function logout() {
    localStorage.removeItem("accessToken");
    delete axios.defaults.headers.common["Authorization"];
    setIsLoggedIn(false);
  }
  return (
    <header>
      <h1 className="header-title"> Cinema Guru </h1>
      <nav className="header-nav">
        <img
          className="user-picture"
          src="https://picsum.photos/100/100"
          alt="User profile"
        />
        <p> Welcome, {userUsername || "User"} !</p>
        <span className="logout-container">
          <FontAwesomeIcon className="logout-icon" icon={faRightFromBracket} />
          <Button label="Logout" className="logout" onClick={logout} />
        </span>
      </nav>
    </header>
  );
}
