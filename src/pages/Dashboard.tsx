import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useMovieStore } from "../store/movieStore";
import MovieCard from "../components/MovieCard";

function Dashboard() {
  const { movies, loading, loadMovies } = useMovieStore();

  useEffect(() => {
    if (movies.length === 0) {
      loadMovies();
    }
  }, [movies.length, loadMovies]);

  const watched = movies.filter(
    (movie) => movie.status === "Watched"
  ).length;

  const watching = movies.filter(
    (movie) => movie.status === "Watching"
  ).length;

  const planToWatch = movies.filter(
    (movie) => movie.status === "Plan to Watch"
  ).length;

  const recentMovies = [...movies].slice(-4).reverse();

  if (loading) {
    return <p>Loading dashboard...</p>;
  }

  return (
    <main className="dashboard">
      <h1>Welcome to CineTrack 🎬</h1>
      <p>Your personal movie collection at a glance.</p>

      <section className="stats-grid">
        <div className="stat-card">
          <h3>Total Movies</h3>
          <h2>{movies.length}</h2>
        </div>

        <div className="stat-card">
          <h3>Watched</h3>
          <h2>{watched}</h2>
        </div>

        <div className="stat-card">
          <h3>Watching</h3>
          <h2>{watching}</h2>
        </div>

        <div className="stat-card">
          <h3>Plan to Watch</h3>
          <h2>{planToWatch}</h2>
        </div>
      </section>

      <section className="recent-section">
        <div className="section-heading">
          <h2>Recently Added Movies</h2>
          <Link to="/movies">View All →</Link>
        </div>

        <div className="movie-grid">
          {recentMovies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </section>
    </main>
  );
}

export default Dashboard;
