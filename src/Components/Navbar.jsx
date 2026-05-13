import React from 'react';
import { Link, NavLink } from "react-router-dom";
import logo from '../assets/bold_logo-removebg.png';  //logo file
import logo_initials from '../assets/name_logo_main.png';
import { FaSearch } from "react-icons/fa";

const Navbar = () => {
    return (
        <nav className="bg-[#0C0E1A]/90 backdrop-blur-md text-white px-6 py-4 mb-4 flex justify-between items-center shadow-lg border-b border-[#1F2233]">

            {/* Left Section - Logo */}
            <Link to="/"
                className="flex items-center space-x-3 hover:opacity-90 transition">
                <img src={logo} alt="BingeVibe Logo" className="w-25 h-12 object-contain hidden sm:block" />
                <img src={logo_initials} alt="BingeVibe Logo" className="h-8 md:h-10 object-contain mt-1" />
            </Link>


            {/* Right Section - Nav Links (desktop) */}
            <div className="hidden md:flex items-center space-x-8">

                {/* Nav Links */}

                <NavLink to="/"
                    className={({ isActive }) => `no-underline hover:text-red-500 transition duration-200 ${isActive ? "text-[#FF5DA2]" : "text-gray-300"}`
                    }>
                    Home
                </NavLink>

                <NavLink to="/movies"
                    className={({ isActive }) => `hover:text-[#FF8C42] transition ${isActive ? "text-[#FF8C42]" : "text-gray-300"}`
                    }>
                    Movies
                </NavLink>

                <NavLink to="/watchlist"
                    className={({ isActive }) => `hover:text-[#00AEEF] transition ${isActive ? "text-[#00AEEF]" : "text-gray-300"}`
                    }>
                    Watchlist
                </NavLink>

                <NavLink to="/about"
                    className={({ isActive }) => `hover:text-[#A046FF] transition ${isActive ? "text-[#A046FF]" : "text-gray-300"}`
                    }>
                    About
                </NavLink>

                {/* Search Bar or Icon */}
                <div className="relative">
                    {/* <FaSearch /> */}
                    <input
                        type="text"
                        placeholder="Search movies..."
                        className="bg-[#1F2233] text-gray-300 text-sm px-3 py-1 rounded-full focus:outline-none focus:ring-1 focus:ring-[#A046FF] placeholder-gray-500"
                    />
                </div>

                {/* Profile Button */}
                <button className="bg-gradient-to-r from-[#00AEEF] to-[#A046FF] px-3 py-1.5 rounded-full text-sm font-medium hover:opacity-90 transition">
                    Sign In
                </button>
            </div>

            {/* Mobile Menu Button */}
            <button className="md:hidden text-3xl text-[#FF5DA2] focus:outline-none">
                ☰
            </button>

        </nav>
    );
};

export default Navbar;
