import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useMovieStore } from "../store/movieStore";
import type { Movie } from "../types/Movie";

function AddMovie() {
  const addMovie = useMovieStore((state) => state.addMovie);
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [genre, setGenre] = useState("");
  const [releaseYear, setReleaseYear] = useState("");
  const [rating, setRating] = useState("");
  const [status, setStatus] = useState<Movie["status"]>("Plan to Watch");
  const [description, setDescription] = useState("");
  const [poster, setPoster] = useState("");
  const [error, setError] = useState("");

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

    if (!Number.isInteger(year) || year < 1888 || year > new Date().getFullYear()) {
      setError("Please enter a valid release year.");
      return;
    }

    if (!Number.isFinite(movieRating) || movieRating < 0 || movieRating > 10) {
      setError("Rating must be between 0 and 10.");
      return;
    }

    const newMovie: Movie = {
      id: Date.now(),
      title: title.trim(),
      genre: genre.trim(),
      releaseYear: year,
      rating: movieRating,
      status,
      description: description.trim(),
      poster: poster.trim(),
    };

    addMovie(newMovie);
    navigate("/movies");
  };

  return (
    <main className="add-movie-page">
      <h1>Add a New Movie 🎬</h1>
      <p>Add a movie to your personal collection.</p>

      <form className="movie-form" onSubmit={handleSubmit}>
        <label htmlFor="title">Movie Title</label>
        <input
          id="title"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Enter movie title"
        />

        <label htmlFor="genre">Genre</label>
        <input
          id="genre"
          value={genre}
          onChange={(event) => setGenre(event.target.value)}
          placeholder="e.g. Action, Drama, Sci-Fi"
        />

        <label htmlFor="releaseYear">Release Year</label>
        <input
          id="releaseYear"
          type="number"
          value={releaseYear}
          onChange={(event) => setReleaseYear(event.target.value)}
        />

        <label htmlFor="rating">Rating (0–10)</label>
        <input
          id="rating"
          type="number"
          min="0"
          max="10"
          step="0.1"
          value={rating}
          onChange={(event) => setRating(event.target.value)}
        />

        <label htmlFor="status">Watch Status</label>
        <select
          id="status"
          value={status}
          onChange={(event) =>
            setStatus(event.target.value as Movie["status"])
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
          onChange={(event) => setDescription(event.target.value)}
          placeholder="Write a short description"
        />

        <label htmlFor="poster">Poster Image URL</label>
        <input
          id="poster"
          type="url"
          value={poster}
          onChange={(event) => setPoster(event.target.value)}
          placeholder="https://example.com/poster.jpg"
        />

        {error && <p className="form-error" role="alert">{error}</p>}

        <button type="submit">Add Movie</button>
      </form>
    </main>
  );
}

export default AddMovie;
