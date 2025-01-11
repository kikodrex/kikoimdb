import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import {
  Bars3Icon,
  XMarkIcon,
  MagnifyingGlassIcon,
  UserCircleIcon,
} from "@heroicons/react/24/outline";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const [searchResults, setSearchResults] = useState([]);
  const [showResults, setShowResults] = useState(false);
  const searchRef = useRef(null);
  const navigate = useNavigate();
  const apiKey = import.meta.env.VITE_TMDB_API_KEY;

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowResults(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const fetchSearchResults = async () => {
      if (searchQuery.trim()) {
        try {
          const [movieRes, tvRes] = await Promise.all([
            axios.get(
              `https://api.themoviedb.org/3/search/movie?api_key=${apiKey}&query=${searchQuery}&language=en-US&page=1`
            ),
            axios.get(
              `https://api.themoviedb.org/3/search/tv?api_key=${apiKey}&query=${searchQuery}&language=en-US&page=1`
            ),
          ]);

          const movies = movieRes.data.results.slice(0, 3).map((movie) => ({
            ...movie,
            type: "movie",
          }));
          const tvShows = tvRes.data.results.slice(0, 3).map((show) => ({
            ...show,
            type: "series",
          }));

          setSearchResults([...movies, ...tvShows]);
          setShowResults(true);
        } catch (error) {
          console.error("Error fetching search results:", error);
        }
      } else {
        setSearchResults([]);
        setShowResults(false);
      }
    };

    const debounceTimer = setTimeout(fetchSearchResults, 300);
    return () => clearTimeout(debounceTimer);
  }, [searchQuery, apiKey]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setSearchQuery("");
      setShowResults(false);
      setShowSearch(false);
      setIsOpen(false);
      navigate(`/search?q=${searchQuery}`);
    }
  };

  const handleResultClick = (result) => {
    setSearchQuery("");
    setShowResults(false);
    setShowSearch(false);
    setIsOpen(false);
    navigate(
      result.type === "movie" ? `/movie/${result.id}` : `/series/${result.id}`
    );
  };

  return (
    <nav className="fixed top-0 left-0 right-0 bg-gray-900/95 backdrop-blur-sm border-b border-gray-800 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0">
            <h1 className="text-2xl font-bold text-red-600">Pixelzz</h1>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              to="/"
              className="text-gray-300 hover:text-white transition-colors"
            >
              Home
            </Link>
            <Link
              to="/explore"
              className="text-gray-300 hover:text-white transition-colors"
            >
              Explore
            </Link>
            <div className="relative" ref={searchRef}>
              <div className="flex items-center bg-gray-800 rounded-full">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search movies & shows..."
                  className="bg-transparent text-sm px-4 py-2 w-64 focus:outline-none text-white rounded-l-full"
                />
                <button
                  onClick={handleSearch}
                  className="p-2 text-gray-400 hover:text-white rounded-r-full"
                >
                  <MagnifyingGlassIcon className="w-5 h-5" />
                </button>
              </div>
              {/* Desktop Search Results */}
              {showResults && searchResults.length > 0 && (
                <div className="absolute top-full right-0 mt-2 w-96 bg-gray-800 rounded-lg shadow-xl overflow-hidden">
                  {searchResults.map((result) => (
                    <div
                      key={`${result.type}-${result.id}`}
                      onClick={() => handleResultClick(result)}
                      className="p-3 hover:bg-gray-700 cursor-pointer flex items-center gap-3"
                    >
                      <div className="w-10 h-14 bg-gray-700 rounded overflow-hidden flex-shrink-0">
                        {result.poster_path ? (
                          <img
                            src={`https://image.tmdb.org/t/p/w92${result.poster_path}`}
                            alt={result.title || result.name}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-gray-500">
                            No Image
                          </div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-white truncate">
                          {result.title || result.name}
                        </p>
                        <p className="text-sm text-gray-400">
                          {result.type === "movie" ? "Movie" : "TV Series"}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <Link
              to="/profile"
              className="text-gray-300 hover:text-white transition-colors"
            >
              <UserCircleIcon className="w-7 h-7" />
            </Link>
          </div>

          {/* Mobile Navigation */}
          <div className="flex md:hidden items-center gap-4">
            <button
              onClick={() => setShowSearch(!showSearch)}
              className="p-2 text-gray-400 hover:text-white rounded-lg"
            >
              <MagnifyingGlassIcon className="w-6 h-6" />
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-gray-400 hover:text-white rounded-lg"
            >
              {isOpen ? (
                <XMarkIcon className="w-6 h-6" />
              ) : (
                <Bars3Icon className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        {showSearch && (
          <div className="md:hidden py-3 relative" ref={searchRef}>
            <form onSubmit={handleSearch} className="flex items-center gap-2">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search movies & shows..."
                className="flex-1 bg-gray-800 text-white text-sm rounded-lg px-4 py-2 focus:outline-none"
              />
              <button
                type="submit"
                className="p-2 text-gray-400 hover:text-white rounded-lg bg-gray-800"
              >
                <MagnifyingGlassIcon className="w-5 h-5" />
              </button>
            </form>
            {/* Mobile Search Results */}
            {showResults && searchResults.length > 0 && (
              <div className="absolute left-0 right-0 mt-2 bg-gray-800 rounded-lg shadow-xl overflow-hidden z-50">
                {searchResults.map((result) => (
                  <div
                    key={`${result.type}-${result.id}`}
                    onClick={() => handleResultClick(result)}
                    className="p-3 hover:bg-gray-700 cursor-pointer flex items-center gap-3"
                  >
                    <div className="w-10 h-14 bg-gray-700 rounded overflow-hidden flex-shrink-0">
                      {result.poster_path ? (
                        <img
                          src={`https://image.tmdb.org/t/p/w92${result.poster_path}`}
                          alt={result.title || result.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-500">
                          No Image
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-white truncate">
                        {result.title || result.name}
                      </p>
                      <p className="text-sm text-gray-400">
                        {result.type === "movie" ? "Movie" : "TV Series"}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden border-t border-gray-800">
            <div className="py-3 space-y-3">
              <Link
                to="/"
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2 text-gray-300 hover:text-white hover:bg-gray-800 rounded-lg transition-colors"
              >
                Home
              </Link>
              <Link
                to="/explore"
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2 text-gray-300 hover:text-white hover:bg-gray-800 rounded-lg transition-colors"
              >
                Explore
              </Link>
              <Link
                to="/profile"
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2 text-gray-300 hover:text-white hover:bg-gray-800 rounded-lg transition-colors"
              >
                Profile
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
