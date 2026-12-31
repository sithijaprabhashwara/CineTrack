import { create } from "zustand";
import type { Movie } from "../types/Movie";
import { getMovies } from "../services/movieService";

interface MovieStore {
  movies: Movie[];
  loading: boolean;
  error: string | null;

  loadMovies: () => Promise<void>;
  addMovie: (movie: Movie) => void;
  updateMovie: (movie: Movie) => void;
  deleteMovie: (id: number) => void;
}

export const useMovieStore = create<MovieStore>((set) => ({
  movies: [],
  loading: false,
  error: null,

  loadMovies: async () => {
    set({ loading: true, error: null });

    try {
      const movies = await getMovies();
      set({ movies, loading: false });
    } catch {
      set({
        error: "Unable to load movies. Please try again.",
        loading: false,
      });
    }
  },

  addMovie: (movie) =>
    set((state) => ({
      movies: [...state.movies, movie],
    })),

  updateMovie: (updatedMovie) =>
    set((state) => ({
      movies: state.movies.map((movie) =>
        movie.id === updatedMovie.id ? updatedMovie : movie
      ),
    })),

  deleteMovie: (id) =>
    set((state) => ({
      movies: state.movies.filter((movie) => movie.id !== id),
    })),
}));
