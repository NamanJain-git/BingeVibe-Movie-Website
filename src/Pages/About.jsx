import React from 'react';
import logo from '../assets/bold_logo-removebg.png';  //logo file


const About = () => {
    return (
        <div>

            <h1>🎬 Project Title</h1>
            {/* <img src={logo} alt="BingeVibe Logo" className="w-25 h-12 object-contain hidden sm:block" /> */}
            <h2>BingeVibe – Movie Discovery and Watchlist Web App</h2><br />

            <h3>🌟 Project Overview</h3>

            <p>BingeVibe is a modern, responsive movie website designed to let users discover, explore, and save movies to a personal watchlist. <br />
                Built with React.js, Tailwind CSS, and Bootstrap, the platform features a dark cinematic UI inspired by Netflix and Prime Video, with a smooth and engaging user experience.</p>

            <h4>⚙️ Tech Stack</h4>

            <pre>{`
            Category	            Tools / Libraries	         Purpose
            Frontend Framework	    React.js (with Vite)	     Component-based fast UI
            Styling	                Tailwind CSS + Bootstrap	 Rapid, responsive design
            Routing	                React Router DOM	         For page navigation
            Icons	                React Icons / Lucide React	 For nav icons and buttons
            State Management	    React useState, useEffect	 Manage movies, watchlist, etc.
            Data (API)	            TMDb API / Dummy JSON	     Fetch movie data
            Animations	            Framer Motion (optional)	 Smooth transitions
            Build Tool	            Vite	                     Fast development server
            Version Control	        Git + GitHub	             Code backup and collaboration
            `}</pre>

            <h4>🎨 Design System</h4> <br />

            <h5>🎭 Theme:Dark Cinematic Theme — sleek, neon-accented UI on deep navy background.</h5>

            <h5>🎨 Color Palette</h5>

            <pre>{` 
            Element	               Color	                  Hex
            Background             Midnight Blue	        #0C0E1A
            Secondary Background   Dark Indigo	            #1F2233
            Accent 1	           Cyan Blue	            #00AEEF
            Accent 2	           Neon Purple	            #A046FF
            Accent 3               Warm Orange	            #FF8C42
            Accent 4	           Pink	                    #FF5DA2
            Text	               Off-white	            #EAEAEA
            `}</pre>

            <h4>🧩 Core Features</h4>

            <h5>🏠 1. Home Page</h5>

            Hero carousel (top trending movie posters)
            Category sections: Trending, Top Rated, New Releases
            “Watch Now” button and “Add to Watchlist” hover effects
            Gradient overlays on posters

            <h5>🎥 2. Movies Page</h5>

            Grid view of all movies
            Genre-based filters (Action, Drama, Sci-Fi, etc.)
            Search bar with instant filtering
            Pagination or “Load More” button

            <h5>💾 3. Watchlist Page</h5>

            Displays all movies user added
            Option to remove a movie
            LocalStorage integration (data persists after reload)

            <h5>👤 4. About Page</h5>

            Brief project description
            Developer details (you 👨‍💻 – Naman Jain)
            Tech stack used
            Credits for movie data (TMDb API)

            <h5>🔍 5. Search Feature</h5>

            Top search bar (global)
            Filters results across all movies dynamically

            <h5>📱 6. Responsive Navbar</h5>

            Left: Logo + Brand name (or initials logo)
            Right: Navigation links, search, and sign-in button
            Mobile: collapsible ☰ menu with animations

            <h5>🧠 7. Watchlist Management</h5>

            “Add to Watchlist” and “Remove” buttons
            Data saved using React state + localStorage
            Small animation for feedback



            <h4>🖌️ UI Components Breakdown</h4>
            <pre>{`
            Component	            Description
            Navbar.jsx	            Responsive top navigation bar with brand, links, search, and sign-in
            HomeHeroBanner.jsx	    Carousel showing trending movie posters
            MovieCard.jsx	        Reusable card showing image, title, rating, and buttons
            MoviesGrid.jsx	        Grid layout of multiple MovieCards
            SearchBar.jsx	        Search input field
            Watchlist.jsx	        Page showing saved movies
            Footer.jsx	            Social links + copyright info
            About.jsx	            About project & developer info
            `}</pre>
            <br />

            <h4>🧱 Folder Structure</h4>
            <pre>{`
            BingeVibe/
            │
            ├── src/
            │   ├── assets/               # Images, logos, icons
            │   ├── components/           # Reusable UI components
            │   │   ├── Navbar.jsx
            │   │   ├── Footer.jsx
            │   │   ├── MovieCard.jsx
            │   │   ├── HomeHeroBanner.jsx
            │   │   └── SearchBar.jsx
            │   ├── pages/                # Page components
            │   │   ├── Home.jsx
            │   │   ├── Movies.jsx
            │   │   ├── Watchlist.jsx
            │   │   └── About.jsx
            │   ├── App.jsx               # Main App Router
            │   ├── main.jsx              # React entry point
            │   └── index.css             # Tailwind + global styles
            │
            ├── package.json
            ├── tailwind.config.js
            └── vite.config.js
            `}</pre>

            BingeVibe is a modern movie discovery web app built with React.js, Tailwind CSS, and Bootstrap.
            It allows users to browse trending movies, view details, and manage their personal watchlist in an intuitive, responsive, and visually appealing interface.
            The project focuses on frontend design, component reusability, and state management, following modern UI/UX principles.

            <h5>🚀 Future Enhancements (Optional)</h5>

            🔒 Login system (Firebase Authentication)
            🌐 Movie details modal (with trailer and cast info)
            ⭐ Rating and Review system
            🧠 AI-based movie recommendations
            🌙 Light/Dark theme toggle
            🎬 Animations using Framer Motion
            💬 Comment section per movie
            🧾 Project Summary (For Report / Presentation)

            <h3>🧑‍💻 Developer Info</h3>

            Name: Naman Jain
            Role: Frontend Developer
            Duration: 1 Week Project
            Tools Used: React, Vite, Tailwind, Bootstrap, TMDb API
            Theme: Dark Mode — Neon Gradient Accents

            <h5>Current Requirements</h5>

            <p>🔹 STEP 1 — Fix current Movies page (CRITICAL)</p>

            Before adding features, stabilize it.

            Fix image loading issue ✔
            Ensure all cards show data ✔
            Ensure modal works from Movies page ✔

            👉 If this isn’t solid, everything else breaks.

         <p>🔹 STEP 2 — Search Functionality (HIGH PRIORITY)</p>

            Add:

            [ 🔍 Search movies... ]

            Behavior:

            Type → instantly filter movies

            Concept:

            movies.filter(movie.title.includes(search))

            👉 This is your first real user feature

            <p>🔹 STEP 3 — Genre Filtering</p>

            Add buttons like:

            Action   Animation   Sci-Fi   Drama

            Behavior:

            Click → show only that genre

            👉 Now your app becomes usable

            <p>🔹 STEP 4 — Watchlist Feature (IMPORTANT)</p>

            This turns your app from UI → product.

            Click “Add to Watchlist”
            Store selected movies (state or localStorage)
            Create /watchlist page

            👉 This is what recruiters look for.

            <p>🔹 STEP 5 — Improve Homepage Architecture</p>

            Right now you manually wrote sections.

            Replace with dynamic logic:

            movies.filter(movie.genre === "action")

            👉 Makes homepage scalable like Netflix

            <p>🔹 STEP 6 — Loading + Empty States</p>

            Add:

            “No movies found” (for search)
            Skeleton loaders (optional)

            👉 Small detail, big impact

            <p>🔹 STEP 7 — API Integration (ADVANCED)</p>

            Replace static data with real API:

            👉 TMDB API

            Flow:

            fetch → state → render → modal

            This upgrades your project from demo → real app

            <p>🔹 STEP 8 — Routing Improvements</p>
            Movie detail page (optional later)
            Deep linking
            <p>🔹 STEP 9 — Performance + UX Polish</p>
            Lazy loading images
            Better animations
            Mobile optimization
            🧭 Clean Roadmap (No confusion)

            Follow THIS exactly:

            1. Fix Movies page (data + images)
            2. Add Search
            3. Add Genre Filter
            4. Build Watchlist
            5. Make homepage dynamic
            6. Add empty states
            7. Integrate API
            8. Polish UX

        </div>
    )

}

export default About; 