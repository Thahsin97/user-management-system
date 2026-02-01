import { jwtDecode } from "jwt-decode";

function Navbar() {
  const token = localStorage.getItem("token");

  let user = null;
  if (token) {
    try {
      user = jwtDecode(token);
    } catch (e) {
      console.log("Invalid token");
    }
  }

  return (
    <div
      style={{
        padding: "12px 20px",
        background: "#2d3436",
        color: "white",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <div style={{ fontWeight: "bold" }}>User Management System</div>

      {user && (
        <div>
          Logged in as <strong>{user.username}</strong>{" "}
          {user.is_superuser && "👑 Admin"}
        </div>
      )}
    </div>
  );
}

export default Navbar;
