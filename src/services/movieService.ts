import axios from "axios";
import type { Movie } from "../types/movie";

const key = import.meta.env.VITE_TMDB_TOKEN;

interface FetchMoviesResults {
  results: Movie[],
  total_pages: number,
}

export default async function fetchMovies(value: string, currentPage: number): Promise<FetchMoviesResults> {
  const response = await axios.get<FetchMoviesResults>(
    "https://api.themoviedb.org/3/search/movie",
    {
      params: {
        query: value,
        page: currentPage,
      },
      headers: {
        Authorization: `Bearer ${key}`,
      },
    }
  )

  return response.data;
}