import React from "react";
import image from "../assets/name_logo_bg.png"
import MovieModal from "./MovieModal";

const Moviecard = ({ movie, onClick }) => {
    return (
        <>

            <div className="moviecard w-54 h-74 rounded-xl overflow-hidden cursor-pointer flex-shrink-0 transform transition duration-300 hover:scale-105 hover:shadow-2xl"
                onClick={onClick}>

                <div className="imagewrapper w-full h-full">
                    <img
                        src={
                            movie.poster && movie.poster !== "N/A"
                                ? movie.poster
                                : "image"
                        }
                        alt={movie.title}
                        
                    />
                    console.log(movie.poster);
                </div>
            </div>

        </>
    )

}

export default Moviecard;