import type { Movie } from "../types/Movie";

interface MovieCardProps {
  movie: Movie;
}

function MovieCard({ movie }: MovieCardProps) {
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
      </div>
    </div>
  );
}

export default MovieCard;
