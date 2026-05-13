import React, { useEffect, useState } from "react";
import MovieCard from "../Components/MovieCard";
import MovieModal from "../Components/MovieModal";
import { getTrendingMovies, formatMovie } from "../api/tmdb";


const Movies = ({
  addToWatchlist,
  removeFromWatchlist,
  isInWatchlist,
}) => {
  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  const apiKey = import.meta.env.VITE_TMDB_API_KEY;

  const openModal = (movie) => {
    setSelectedMovie(movie);
  };

  const closeModal = () => {
    setSelectedMovie(null);
  };

  useEffect(() => {
    const loadMovies = async () => {
      try {
        const data = await getTrendingMovies();
        setMovies(data.map(formatMovie));
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    loadMovies();
  }, []);

  // useEffect(() => {
  //   const fetchMovies = async () => {
  //     try {
  //       const res = await fetch(
  //         `https://api.themoviedb.org/3/trending/movie/day?api_key=${apiKey}`
  //       );

  //       const data = await res.json();

  //       const formattedMovies = data.results.map((movie) => ({
  //         id: movie.id,
  //         title: movie.title,
  //         year: movie.release_date?.slice(0, 4),
  //         poster: `https://image.tmdb.org/t/p/w500${movie.poster_path}`,
  //         description: movie.overview,
  //         rating: movie.vote_average,
  //       }));

  //       setMovies(formattedMovies);
  //     } catch (error) {
  //       console.error("TMDB Error:", error);
  //     } finally {
  //       setLoading(false);
  //     }
  //   };

  //   fetchMovies();
  // }, []);



  return (
    <>
      <div className="min-h-screen bg-[#0C0E1A] pt-24 px-6">
        <h1 className="text-3xl font-bold text-white mb-8">
          Explore Movies
        </h1>

        {loading ? (
          <p className="text-gray-400">Loading movies...</p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-5">
            {movies.map((movie) => (
              <MovieCard
                key={movie.id}
                movie={movie}
                onClick={() => openModal(movie)}
              />
            ))}
          </div>
        )}
      </div>

      {selectedMovie && (
        <MovieModal
          movie={selectedMovie}
          onClose={closeModal}
          addToWatchlist={addToWatchlist}
          removeFromWatchlist={removeFromWatchlist}
          isInWatchlist={isInWatchlist}
        />
      )}
    </>
  );
};

export default Movies;

