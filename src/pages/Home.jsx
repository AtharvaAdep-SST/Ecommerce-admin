
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Home() {
  const navigate = useNavigate();
  const { user, logoutUser } = useAuth();

  function handleLogout() {
    logoutUser();
    navigate("/login", { replace: true });
  }

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      background: "#f3f4f6",
      fontFamily: "Arial"
    }}>
      <h1>Welcome to Our Store!</h1>

      <h2>Hello, {user?.name || "Customer"}!</h2>

      <p>You have successfully logged in.</p>

      <button
        onClick={handleLogout}
        style={{
          padding: "12px 25px",
          background: "#2563eb",
          color: "white",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer"
        }}
      >
        Logout
      </button>
    </div>
  );
}

export default Home;
