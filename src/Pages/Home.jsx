import React, { useState, useEffect } from "react";
import Herocarousel from "../Components/HeroSection";
import MovieCard from "../Components/MovieCard";
import MovieModal from "../Components/MovieModal";

import {
  getTrendingMovies,
  getMoviesByGenre,
  formatMovie,
} from "../api/tmdb";

const Home = ({
  addToWatchlist,
  removeFromWatchlist,
  isInWatchlist,
}) => {
  const [trendingMovies, setTrendingMovies] = useState([]);
  const [actionMovies, setActionMovies] = useState([]);
  const [scifiMovies, setScifiMovies] = useState([]);
  const [animationMovies, setAnimationMovies] = useState([]);

  const [selectedMovie, setSelectedMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  const openModal = (movie) => {
    setSelectedMovie(movie);
  };

  const closeModal = () => {
    setSelectedMovie(null);
  };

  // scroll lock
  useEffect(() => {
    document.body.style.overflow = selectedMovie ? "hidden" : "auto";
  }, [selectedMovie]);

  // fetch homepage movies
  useEffect(() => {
    const loadHomeMovies = async () => {
      try {
        const trending = await getTrendingMovies();
        const action = await getMoviesByGenre(28);
        const scifi = await getMoviesByGenre(878);
        const animation = await getMoviesByGenre(16);

        setTrendingMovies(trending.map(formatMovie));
        setActionMovies(action.map(formatMovie));
        setScifiMovies(scifi.map(formatMovie));
        setAnimationMovies(animation.map(formatMovie));
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    loadHomeMovies();
  }, []);

  const renderCards = (movies) =>
    movies.map((movie) => (
      <MovieCard
        key={movie.id}
        movie={movie}
        onClick={() => openModal(movie)}
      />
    ));

  return (
    <>
      <Herocarousel />

      {loading ? (
        <p className="text-center text-gray-400 mt-10">
          Loading homepage...
        </p>
      ) : (
        <>
          {/* Trending */}
          <section className="mt-20">
            <div className="max-w-7xl mx-auto px-4">
              <h2 className="text-xl font-semibold text-white mb-4">
                Trending Now
              </h2>
              <div className="flex gap-4 overflow-x-auto pb-4 hide-scrollbar">
                {renderCards(trendingMovies)}
              </div>
            </div>
          </section>

          {/* Action */}
          <section className="mt-20">
            <div className="max-w-7xl mx-auto px-4">
              <h2 className="text-xl font-semibold text-white mb-4">
                Action Movies
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8">
                {renderCards(actionMovies)}
              </div>
            </div>
          </section>

          {/* Sci-Fi */}
          <section className="mt-20">
            <div className="max-w-7xl mx-auto px-4">
              <h2 className="text-xl font-semibold text-white mb-4">
                Sci-Fi Movies
              </h2>
              <div className="flex gap-4 overflow-x-auto pb-4 hide-scrollbar">
                {renderCards(scifiMovies)}
              </div>
            </div>
          </section>

          {/* Animation */}
          <section className="mt-20 mb-20">
            <div className="max-w-7xl mx-auto px-4">
              <h2 className="text-xl font-semibold text-white mb-4">
                Animation
              </h2>
              <div className="flex gap-4 overflow-x-auto pb-4 hide-scrollbar">
                {renderCards(animationMovies)}
              </div>
            </div>
          </section>
        </>
      )}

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

export default Home;

//     const scrollRef = useRef(null);
//     useEffect(() => {
//   const container = scrollRef.current;
//   if (!container) return;
//   const scrollStep = 220; // one card width (adjust if needed)
//   const delay = 2500;
//   const interval = setInterval(() => {
//     const maxScrollLeft =
//       container.scrollWidth - container.clientWidth;
//     if (container.scrollLeft >= maxScrollLeft - 10) {
//       // reset to start
//       container.scrollTo({ left: 0, behavior: "smooth" });
//     } else {
//       container.scrollBy({ left: scrollStep, behavior: "smooth" });
//     }
//   }, delay);
//         return () => clearInterval(interval);
//     }, []);