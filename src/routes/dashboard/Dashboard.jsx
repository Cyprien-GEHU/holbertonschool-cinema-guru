import "./dashboard.css";
import Header from "../../components/navigation/Header";
import Sidebar from "../../components/navigation/SideBar";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";
import HomePage from "./HomePage";
import Favorites from "./Favorites";
import WatchLater from "./WatchLater";

export default function Dashboard({ userUsername, setIsloggedIn }) {
  const [Small, setSmall] = useState(false);

  return (
    <BrowserRouter>
      <div className="dashboard">
        <Header userUsername={userUsername} setIsLoggedIn={setIsloggedIn} />
        <div className="dashboard-body">
          <Sidebar username={userUsername} small={Small} setSmall={setSmall} />
          <main className="dashboard-main">
            <Routes>
              <Route path="/home" element={<HomePage />} />
              <Route path="/favorites" element={<Favorites />} />
              <Route path="/watchlater" element={<WatchLater />} />
              <Route path="*" element={<Navigate to="/home" remplace />} />
            </Routes>
          </main>
        </div>
      </div>
    </BrowserRouter>
  );
}
