import { useState } from "react";
import api from "../services/api";

function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const login = async () => {
  try {
    const res = await api.post("/token/", { username, password });

    const access = res.data.access;
    localStorage.setItem("token", access);


    const payload = JSON.parse(atob(access.split(".")[1]));
    localStorage.setItem("is_superuser", payload.is_superuser);

    onLogin(); 
  } catch (err) {
    alert("Invalid credentials");
  }
};

 return (
  <div style={{ maxWidth: "350px", margin: "auto" }}>
    <h2>Login</h2>
    <input
      type="text"
      placeholder="Username"
      onChange={(e) => setUsername(e.target.value)}
      style={{ width: "100%", marginBottom: "10px" }}
    />
    <input
      type="password"
      placeholder="Password"
      onChange={(e) => setPassword(e.target.value)}
      style={{ width: "100%", marginBottom: "10px" }}
    />
    <button className="btn-primary" style={{ width: "100%" }} onClick={login}>
      Login
    </button>
  </div>
);
}

export default Login;