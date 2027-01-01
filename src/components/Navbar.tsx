
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const isLoggedIn = Boolean(
    localStorage.getItem("cinetrack-token")
  );

  const handleLogout = () => {
    localStorage.removeItem("cinetrack-token");
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        🎬 CineTrack
      </Link>

      <div className="nav-links">
        {isLoggedIn && (
          <>
            <Link to="/">Home</Link>
            <Link to="/movies">Movies</Link>
            <Link to="/add-movie">Add Movie</Link>
            <button onClick={handleLogout}>Logout</button>
          </>
        )}

        {!isLoggedIn && <Link to="/login">Login</Link>}
      </div>
    </nav>
  );
}

export default Navbar;
