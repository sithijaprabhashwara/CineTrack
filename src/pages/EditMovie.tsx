import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useMovieStore } from "../store/movieStore";
import type { Movie } from "../types/Movie";

function EditMovie() {
  const { id } = useParams();
  const navigate = useNavigate();

  const movie = useMovieStore((state) =>
    state.movies.find((item) => item.id === Number(id))
  );

  const updateMovie = useMovieStore((state) => state.updateMovie);

  const [title, setTitle] = useState(movie?.title ?? "");
  const [genre, setGenre] = useState(movie?.genre ?? "");
  const [releaseYear, setReleaseYear] = useState(
    String(movie?.releaseYear ?? "")
  );
  const [rating, setRating] = useState(String(movie?.rating ?? ""));
  const [status, setStatus] = useState<Movie["status"]>(
    movie?.status ?? "Plan to Watch"
  );
  const [description, setDescription] = useState(
    movie?.description ?? ""
  );
  const [poster, setPoster] = useState(movie?.poster ?? "");
  const [error, setError] = useState("");

  if (!movie) {
    return (
      <main className="add-movie-page">
        <h1>Movie not found</h1>
        <button onClick={() => navigate("/movies")}>
          Back to Movies
        </button>
      </main>
    );
  }

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const year = Number(releaseYear);
    const movieRating = Number(rating);

    if (
      !title.trim() ||
      !genre.trim() ||
      !releaseYear ||
      !rating ||
      !description.trim() ||
      !poster.trim()
    ) {
      setError("Please complete all fields.");
      return;
    }

    if (
      !Number.isInteger(year) ||
      year < 1888 ||
      year > new Date().getFullYear()
    ) {
      setError("Please enter a valid release year.");
      return;
    }

    if (
      !Number.isFinite(movieRating) ||
      movieRating < 0 ||
      movieRating > 10
    ) {
      setError("Rating must be between 0 and 10.");
      return;
    }

    updateMovie({
      ...movie,
      title: title.trim(),
      genre: genre.trim(),
      releaseYear: year,
      rating: movieRating,
      status,
      description: description.trim(),
      poster: poster.trim(),
    });

    navigate("/movies");
  };

  return (
    <main className="add-movie-page">
      <h1>Edit Movie ✏️</h1>
      <p>Update your movie information.</p>

      <form className="movie-form" onSubmit={handleSubmit}>
        <label htmlFor="title">Movie Title</label>
        <input
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <label htmlFor="genre">Genre</label>
        <input
          id="genre"
          value={genre}
          onChange={(e) => setGenre(e.target.value)}
        />

        <label htmlFor="releaseYear">Release Year</label>
        <input
          id="releaseYear"
          type="number"
          value={releaseYear}
          onChange={(e) => setReleaseYear(e.target.value)}
        />

        <label htmlFor="rating">Rating (0–10)</label>
        <input
          id="rating"
          type="number"
          min="0"
          max="10"
          step="0.1"
          value={rating}
          onChange={(e) => setRating(e.target.value)}
        />

        <label htmlFor="status">Watch Status</label>
        <select
          id="status"
          value={status}
          onChange={(e) =>
            setStatus(e.target.value as Movie["status"])
          }
        >
          <option value="Plan to Watch">Plan to Watch</option>
          <option value="Watching">Watching</option>
          <option value="Watched">Watched</option>
        </select>

        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <label htmlFor="poster">Poster Image URL</label>
        <input
          id="poster"
          type="url"
          value={poster}
          onChange={(e) => setPoster(e.target.value)}
        />

        {error && <p className="form-error" role="alert">{error}</p>}

        <button type="submit">Save Changes</button>
      </form>
    </main>
  );
}

export default EditMovie;
