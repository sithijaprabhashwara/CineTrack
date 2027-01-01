
import { useMovieStore } from "../store/movieStore";
import type { Movie } from "../types/Movie";
import { useNavigate } from "react-router-dom";
interface MovieCardProps {
  movie: Movie;
}

function MovieCard({ movie }: MovieCardProps) {
  const navigate = useNavigate();

  const deleteMovie = useMovieStore((state) => state.deleteMovie);

  const handleDelete = () => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${movie.title}"?`
    );

    if (confirmed) {
      deleteMovie(movie.id);
    }
  };

  return (
    <div className="movie-card">
      <img
        src={movie.poster}
        alt={`${movie.title} poster`}
      />

      <div className="movie-info">
        <h3>{movie.title}</h3>
        <p>{movie.genre} • {movie.releaseYear}</p>
        <p>⭐ {movie.rating}/10</p>
        <span>{movie.status}</span>

        <div className="movie-actions">
          <button
             type="button"
             onClick={() => navigate(`/edit-movie/${movie.id}`)}
          >
             Edit
          </button>
          <button type="button" onClick={handleDelete}>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default MovieCard;
