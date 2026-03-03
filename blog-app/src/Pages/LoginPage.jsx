import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function LoginPage() {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  return (
    <div>
      <h1>Login</h1>

      {isAuthenticated ? (
        <p>You’re already logged in.</p>
      ) : (
        <button
          onClick={() => {
            login();
            navigate("/admin");
          }}
        >
          Log In
        </button>
      )}
    </div>
  );
}