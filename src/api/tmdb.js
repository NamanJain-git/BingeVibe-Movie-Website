const apiKey = import.meta.env.VITE_TMDB_API_KEY;
console.log(apiKey);
const baseUrl = "https://api.themoviedb.org/3";
const imageBase = "https://image.tmdb.org/t/p/w500";


export const getMoviesByGenre = async (genreId) => {
  const res = await fetch(
    `${baseUrl}/discover/movie?api_key=${apiKey}&with_genres=${genreId}`
  );

  const data = await res.json();
  return data.results;
};

const fetchData = async (endpoint) => {
  const res = await fetch(`${baseUrl}${endpoint}?api_key=${apiKey}`);
  const data = await res.json();
  return data.results;
};

export const getTrendingMovies = async () => {
  return fetchData("/trending/movie/day");
};

export const getActionMovies = async () => {
  return fetchData("/movie/popular");
};

export const getScifiMovies = async () => {
  return fetchData("/movie/top_rated");
};

export const getAnimationMovies = async () => {
  return fetchData("/movie/upcoming");
};

export const formatMovie = (movie) => ({
  id: movie.id,
  title: movie.title,
  poster: `${imageBase}${movie.poster_path}`,
  description: movie.overview,
  year: movie.release_date?.slice(0, 4),
  rating: movie.vote_average,
});