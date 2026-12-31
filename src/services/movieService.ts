import type { Movie } from "../types/Movie";

export const getMovies = async (): Promise<Movie[]> => {
  const response = await fetch("/data/movies.json");

  if (!response.ok) {
    throw new Error("Failed to load movies");
  }

  const movies: Movie[] = await response.json();

  return movies;
};
