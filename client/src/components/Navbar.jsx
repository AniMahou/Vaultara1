import { Link } from "react-router-dom";

export default function Navbar() {
  const user = localStorage.getItem("user"); // simple auth check

  return (
    <nav style={{ padding: "1rem 2rem", backgroundColor: "#d1fae5", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <Link to="/" style={{ fontWeight: "bold", fontSize: "1.5rem", color: "#065f46" }}>InternshipTracker</Link>
      <div style={{ display: "flex", gap: "1rem" }}>
        {!user ? (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        ) : (
          <Link to="/dashboard">Dashboard</Link>
        )}
      </div>
    </nav>
  );
}
