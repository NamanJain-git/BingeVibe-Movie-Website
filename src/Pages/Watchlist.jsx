import React from 'react';
import MovieModal from '../Components/MovieModal';
import MovieCard from '../Components/MovieCard';
import { useState } from "react";

const Watchlist = ({ watchlist, addToWatchlist, removeFromWatchlist, isInWatchlist }) => {

    const [selectedMovie, setSelectedMovie] = useState(null);

    const openModal = (movie) => {
        setSelectedMovie(movie);
    };

    const closeModal = () => {
        setSelectedMovie(null);
    };

    return (
        <>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-5">
                {watchlist.map((movie) => (
                    <MovieCard
                        key={movie.id}
                        movie={movie}
                        onClick={() => openModal(movie)}/>
                ))}
            </div>

            {watchlist.length === 0 && (
                <p className="text-gray-400 text-center mt-10">
                    Your watchlist is empty.
                </p>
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
    )

}

export default Watchlist; 