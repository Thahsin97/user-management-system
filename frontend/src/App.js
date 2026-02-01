import { useState, useEffect } from "react";
import Login from "./components/Login";
import UserList from "./components/UserList";
import Navbar from "./components/Navbar";

function App() {
  const [loggedIn, setLoggedIn] = useState(!!localStorage.getItem("token"));
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
  const token = localStorage.getItem("token");
  if (!token) return;

  try {
    const payload = JSON.parse(atob(token.split(".")[1]));
    setIsAdmin(payload.is_superuser === true);
  } catch (err) {
    console.log("Invalid token");
  }
}, [loggedIn]);

  const logout = () => {
    localStorage.clear();
    setLoggedIn(false);
    setIsAdmin(false);
  };

  return (
  <div className="container">
    {loggedIn ? (
      <>
        <Navbar />
        <button className="btn-secondary" onClick={logout}>Logout</button>
        <UserList isAdmin={isAdmin} />
      </>
    ) : (
      <Login onLogin={() => setLoggedIn(true)} />
    )}
  </div>
);
}

export default App;