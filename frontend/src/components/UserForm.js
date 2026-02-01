import { useState, useEffect } from "react";
import api from "../services/api";

function UserForm({ onSuccess, editingUser }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isSuperuser, setIsSuperuser] = useState(false);

  useEffect(() => {
    if (editingUser) {
      setUsername(editingUser.username);
      setIsSuperuser(editingUser.is_superuser || false);
      setPassword(""); // keep empty, optional to change
    } else {
      setUsername("");
      setPassword("");
      setIsSuperuser(false);
    }
  }, [editingUser]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingUser) {
        // Edit existing user
        const res = await api.put(`/users/${editingUser.id}/`, {
          username,
          password: password || undefined, // optional, only update if filled
          is_superuser: isSuperuser,
        });
        alert("User updated successfully!");
        onSuccess(res.data);
      } else {
        // Add new user
        const res = await api.post("/users/", {
          username,
          password,
          is_superuser: isSuperuser,
        });
        alert("New user created!");
        onSuccess(res.data);
        setUsername("");
        setPassword("");
        setIsSuperuser(false);
      }
    } catch (err) {
      console.error(err);
      alert("Error saving user");
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginTop: "20px", border: "1px solid #ccc", padding: "10px", borderRadius: "5px" }}>
      <h3>{editingUser ? "Edit User" : "Add New User"}</h3>

      <div style={{ marginBottom: "10px" }}>
        <label>Username: </label>
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
      </div>

      <div style={{ marginBottom: "10px" }}>
        <label>Password: </label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder={editingUser ? "(Leave blank to keep current)" : ""}
          required={!editingUser} // required for new user
        />
      </div>

      <div style={{ marginBottom: "10px" }}>
        <label>
          <input
            type="checkbox"
            checked={isSuperuser}
            onChange={(e) => setIsSuperuser(e.target.checked)}
          />{" "}
          Admin
        </label>
      </div>

      <button type="submit">{editingUser ? "Update User" : "Add User"}</button>
    </form>
  );
}

export default UserForm;