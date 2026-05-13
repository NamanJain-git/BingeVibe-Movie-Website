import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import Home from "./Pages/Home";
import Movies from "./Pages/Movies";
import Watchlist from "./Pages/Watchlist";
import About from "./Pages/About";
import Details from "./Pages/Details";
import { useState } from "react";
import { useEffect } from "react";


const App = () => {

  const [watchlist, setWatchlist] = useState(()=>{
    const saved = localStorage.getItem("watchlist");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(()=>{
    localStorage.setItem("watchlist", JSON.stringify(watchlist));
  }, [watchlist]);

  const addToWatchlist = (movie) => {
    const alreadyExists = watchlist.some((item) => item.id === movie.id);
    if (!alreadyExists) {
      setWatchlist([...watchlist, movie]);
    }
  };
  const removeFromWatchlist = (id) => {
    setWatchlist(watchlist.filter((movie) => movie.id !== id));
  };
  const isInWatchlist = (id) => {
    return watchlist.some((movie) => movie.id === id);
  };


  return (
    <BrowserRouter>
      <div className="bg-[#0C0E1A] text-white min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={ <Home addToWatchlist={addToWatchlist} removeFromWatchlist={removeFromWatchlist} isInWatchlist={isInWatchlist} />}/>
            <Route path="/about" element={<About />} />
            <Route path="/details/:id" element={<Details />} />
            <Route path="/movies" element={<Movies watchlist={watchlist} isInWatchlist={isInWatchlist} addToWatchlist={addToWatchlist} removeFromWatchlist={removeFromWatchlist} />} />
            <Route path="/watchlist" element={<Watchlist watchlist={watchlist} addToWatchlist={addToWatchlist} removeFromWatchlist={removeFromWatchlist} isInWatchlist={isInWatchlist} />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;

