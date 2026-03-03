import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <header style={{ display: "flex", gap: 12, padding: 12, alignItems: "center" }}>
      <Link to="/">Home</Link>
      <Link to="/blog">Blog</Link>

      <div style={{ marginLeft: "auto", display: "flex", gap: 12 }}>
        {!isAuthenticated ? (
          <Link to="/login">Log In</Link>
        ) : (
          <>
            <Link to="/admin">Admin</Link>
            <button
              onClick={() => {
                logout();
                navigate("/");
              }}
            >
              Log Out
            </button>
          </>
        )}
      </div>
    </header>
  );
}