import axios from "axios";
import type { Movie } from "../types/movie";
interface FetchMoviesResults {
  results: Movie[];
  total_pages: number;
}
export default async function fetchMovies(
  value: string,
  currentPage: number,
): Promise<FetchMoviesResults> {
  const response = await axios.get<FetchMoviesResults>(
    "http://localhost:3001/api/movies",
    {
      params: {
        query: value,
        page: currentPage,
      },
    },
  );
  return response.data;
}
