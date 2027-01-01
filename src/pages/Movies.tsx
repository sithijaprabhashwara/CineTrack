import { useEffect } from "react";
import MovieCard from "../components/MovieCard";
import { useMovieStore } from "../store/movieStore";

function Movies() {
  const { movies, loading, error, loadMovies } = useMovieStore();

  useEffect(() => {
  if (movies.length === 0) {
    loadMovies();
  }
}, [movies.length, loadMovies]);

  if (loading) {
    return <p>Loading movies...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <main className="movies-page">
      <h1>My Movie Collection 🎬</h1>

      <div className="movie-grid">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </main>
  );
}

export default Movies;
