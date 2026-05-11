import axios from "axios";

const API_KEY = process.env.TMDB_TOKEN;

export const searchMovies = async (query, page = 1) => {
  const response = await axios.get(
    "https://api.themoviedb.org/3/search/movie",
    {
      params: {
        query,
        page,
      },
      headers: {
        Authorization: `Bearer ${API_KEY}`,
      },
    },
  );

  return {
    results: response.data.results.map((movie) => ({
      id: movie.id,
      title: movie.title,
      rating: movie.vote_average,
      poster: `https://image.tmdb.org/t/p/w500${movie.poster_path}`,
      backdrop: `https://image.tmdb.org/t/p/w500${movie.backdrop_path}`,
      overview: movie.overview,
      release: movie.release_date,
    })),
    total_pages: response.data.total_pages,
  };
};
