import React from 'react';
import { Link, NavLink } from "react-router-dom";
import image from "../assets/name_logo_bg.png"
import { IoIosCloseCircle } from "react-icons/io";

const MovieModal = ({ movie, onClose, addToWatchlist, isInWatchlist, removeFromWatchlist}) => {

    const alreadyAdded = isInWatchlist(movie.id);
    
    return (
        <>

            <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center px-4 modalOverlay">
                <div className="flex items-center justify-center min-h-screen px-4 modalWrapper">
                    <div className="relative w-[90%] max-w-7xl max-h-[90vh] bg-[#0C0E1A] rounded-xl overflow-hidden shadow-2xl flex animate-[fadeIn_0.3s_ease]">

                        <button onClick={onClose} className="absolute top-5 right-5 text-white text-4xl hover:scale-110 transition width-25px modalCloseBtn"><IoIosCloseCircle /></button>

                        <div className="w-2/5 p-6 flex items-center justify-center modalLeft">
                            <img className="w-full h-auto object-cover rounded-lg shadow-lg" src={movie.poster} alt={movie.title} />
                        </div>

                        <div className="w-3/5 p-8 overflow-y-auto modalRight">
                            <h2 className='text-2xl font-semibold mb-3'>{movie.title}</h2>
                            <div className="flex items-center gap-4 text-sm text-gray-400 mb-4">
                                <span>{movie.year}</span>
                                <span>⭐{movie.rating}</span>
                                <span>{movie.duration}</span>
                            </div>
                            <p className='text-gray-300 text-sm  mb-6 leading-relaxed'> {movie.description}</p>

                            <div className="flex items-center gap-4">

                                {alreadyAdded ? (
                                    <button
                                        onClick={() => removeFromWatchlist(movie.id)}
                                        className="bg-red-500 px-5 py-2 rounded-full text-sm font-medium hover:opacity-90 transition">
                                        Remove from Watchlist
                                    </button>
                                ) : (
                                    <button
                                        onClick={() => addToWatchlist(movie)}
                                        className="bg-gradient-to-r from-[#00AEEF] to-[#A046FF] px-5 py-2 rounded-full text-sm font-medium hover:opacity-90 transition">
                                        Add to Watchlist
                                    </button>
                                )}

                                <button className="bg-[#1F2233] px-5 py-2 rounded-full text-sm text-gray-300 hover:bg-[#2a2d45] transition">
                                    Trailer
                                </button>

                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </>
    )
}

export default MovieModal;