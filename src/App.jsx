import "./App.css";
import { useEffect, useState } from "react";
import axios from "axios";
import Dashboard from "./routes/dashboard/Dashboard";
import Authentication from "./routes/auth/Authentication";

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userUsername, setUserUsername] = useState("");

  useEffect(() => {
    (async () => {
      const accesToken = localStorage.getItem("accessToken");
      if (!accesToken) {
        setIsLoggedIn(false);
        return;
      }
      try {
        const res = await axios.post(
          "/api/auth",
          {},
          {
            headers: { Authorization: `Bearer ${accesToken}` },
          },
        );
        axios.defaults.headers.common["Authorization"] = `Bearer ${accesToken}`;
        setIsLoggedIn(true);
        setUserUsername(res.data.username);
      } catch (error) {
        setIsLoggedIn(false);
      }
    })();
  }, []);

  return (
    <>
      <main className="app-container">
        {isLoggedIn ? (
          <Dashboard
            userUsername={userUsername}
            setIsloggedIn={setIsLoggedIn}
          />
        ) : (
          <Authentication
            setIsLoggedIn={setIsLoggedIn}
            setUserUsername={setUserUsername}
          />
        )}
      </main>
    </>
  );
}
