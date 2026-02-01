import { useEffect, useState, useCallback } from "react";
import api from "../services/api";
import UserForm from "./UserForm";

function UserList({ isAdmin }) {
  const [users, setUsers] = useState([]);
  const [editingUser, setEditingUser] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [nextPage, setNextPage] = useState(null);
  const [prevPage, setPrevPage] = useState(null);

  const fetchUsers = useCallback(async () => {
  try {
    setLoading(true);
    const res = await api.get(`/users/?search=${search}`);

    console.log("API RESPONSE:", res.data); 

    setUsers(res.data.results || res.data || []); 
    setNextPage(res.data.next || null);
    setPrevPage(res.data.previous || null);
  } catch (err) {
    alert("Session expired. Please login again.");
    localStorage.clear();
    window.location.reload();
  } finally {
    setLoading(false);
  }
}, [search]);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const fetchPage = async (url) => {
  try {
    setLoading(true);
    const res = await api.get(url);

    setUsers(res.data.results || res.data || []); 
    setNextPage(res.data.next || null);
    setPrevPage(res.data.previous || null);
  } finally {
    setLoading(false);
  }
};

  const deleteUser = async (id) => {
    if (!window.confirm("Are you sure?")) return;
    try {
      await api.delete(`/users/${id}/`);
      setUsers(users.filter((u) => u.id !== id));
    } catch {
      alert("Error deleting user");
    }
  };

  const addUser = (newUser) => {
    setUsers([...users, newUser]);
    setShowForm(false);
  };

  const updateUser = (updatedUser) => {
    setUsers(users.map((u) => (u.id === updatedUser.id ? updatedUser : u)));
    setEditingUser(null);
    setShowForm(false);
  };

  useEffect(() => {
  console.log("USERS FROM API:", users);
}, [users]);


  return (
    <div
      style={{
        maxWidth: "700px",
        margin: "30px auto",
        padding: "20px",
        background: "#fff",
        borderRadius: "10px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
      }}
    >
      <h2 style={{ marginBottom: "15px" }}>User Management</h2>

      <input
        type="text"
        placeholder="Search by username or email..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          width: "100%",
          padding: "8px",
          marginBottom: "15px",
          borderRadius: "6px",
          border: "1px solid #ddd",
        }}
      />

      {loading && <p>Loading users...</p>}

      {users.map((u) => (
        <div
          key={u.id}
          style={{
            padding: "12px",
            border: "1px solid #eee",
            borderRadius: "8px",
            marginBottom: "10px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <strong>{u.username}</strong>

              {u.is_superuser || u.is_staff || u.is_admin ? (

                <span
                  style={{
                    background: "#ffeaa7",
                    color: "#6b5900",
                    padding: "2px 6px",
                    borderRadius: "12px",
                    fontSize: "11px",
                    fontWeight: "bold",
                  }}
                >
                  ADMIN
                </span>
              ) : (
                <span
                  style={{
                    background: "#dfe6e9",
                    color: "#2d3436",
                    padding: "2px 6px",
                    borderRadius: "12px",
                    fontSize: "11px",
                  }}
                >
                  USER
                </span>
              )}
            </div>
            <div style={{ fontSize: "12px", color: "gray" }}>{u.email}</div>
          </div>

          {isAdmin && !(u.is_superuser || u.is_staff || u.is_admin) && (

            <div>
              <button
                onClick={() => {
                  setEditingUser(u);
                  setShowForm(true);
                }}
                style={{
                  padding: "5px 10px",
                  borderRadius: "5px",
                  border: "none",
                  background: "#0984e3",
                  color: "white",
                  marginRight: "6px",
                }}
              >
                Edit
              </button>

              <button
                onClick={() => deleteUser(u.id)}
                style={{
                  padding: "5px 10px",
                  borderRadius: "5px",
                  border: "none",
                  background: "#d63031",
                  color: "white",
                }}
              >
                Delete
              </button>
            </div>
          )}
        </div>
      ))}

      {isAdmin && !showForm && (
        <button
          onClick={() => {
            setEditingUser(null);
            setShowForm(true);
          }}
          style={{
            marginTop: "15px",
            padding: "8px 12px",
            borderRadius: "6px",
            border: "none",
            background: "#00b894",
            color: "white",
          }}
        >
          + Add New User
        </button>
      )}

      {isAdmin && showForm && (
        <UserForm
          key={editingUser ? editingUser.id : "new"}
          editingUser={editingUser}
          onSuccess={editingUser ? updateUser : addUser}
        />
      )}

      <div style={{ marginTop: "20px" }}>
        {prevPage && (
          <button onClick={() => fetchPage(prevPage)}>⬅ Prev</button>
        )}
        {nextPage && (
          <button
            onClick={() => fetchPage(nextPage)}
            style={{ marginLeft: "10px" }}
          >
            Next ➡
          </button>
        )}
      </div>
    </div>
  );
}

export default UserList;