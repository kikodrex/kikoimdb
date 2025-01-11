import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

const MoviePlayer = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [recommendedMovies, setRecommendedMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const apiKey = import.meta.env.VITE_TMDB_API_KEY;

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [movieRes, recommendationsRes, popularRes] = await Promise.all([
          axios.get(
            `https://api.themoviedb.org/3/movie/${id}?api_key=${apiKey}&language=en-US`
          ),
          axios.get(
            `https://api.themoviedb.org/3/movie/${id}/recommendations?api_key=${apiKey}&language=en-US&page=1`
          ),
          axios.get(
            `https://api.themoviedb.org/3/movie/popular?api_key=${apiKey}&language=en-US&page=1`
          ),
        ]);

        setMovie(movieRes.data);

        // If recommendations exist, use them; otherwise, use popular movies
        const recommendations = recommendationsRes.data.results;
        if (recommendations && recommendations.length > 0) {
          setRecommendedMovies(recommendations.slice(0, 12));
        } else {
          const popularMovies = popularRes.data.results.filter(
            (m) => m.id !== parseInt(id)
          );
          setRecommendedMovies(popularMovies.slice(0, 12));
        }

        setLoading(false);
      } catch (error) {
        console.error("Error fetching data:", error);
        setLoading(false);
      }
    };

    fetchData();
  }, [id, apiKey]);

  if (loading || !movie) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Fixed top spacing to prevent content from hiding under navbar */}
      <div className="h-16"></div>

      <div className="container mx-auto px-4 py-6">
        {/* Movie Title */}
        <div className="max-w-4xl mx-auto mb-4">
          <h1 className="text-xl md:text-2xl font-bold">{movie.title}</h1>
        </div>

        {/* Player Section */}
        <div className="max-w-4xl mx-auto mb-8">
          {/* Player Container with 16:9 aspect ratio */}
          <div className="relative bg-black rounded-lg overflow-hidden shadow-lg">
            <div
              className="relative w-full h-0"
              style={{ paddingBottom: "56.25%" }}
            >
              <iframe
                src={`https://www.2embed.cc/embed/${id}`}
                className="absolute top-0 left-0 w-full h-full"
                frameBorder="0"
                title={movie.title}
                allowFullScreen
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                webkitallowfullscreen="true"
                mozallowfullscreen="true"
              />
            </div>
          </div>
        </div>

        {/* Recommended Movies */}
        {recommendedMovies.length > 0 && (
          <div className="max-w-4xl mx-auto">
            <h2 className="text-xl font-bold mb-4">Recommended Movies</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {recommendedMovies.map((movie) => (
                <Link
                  key={movie.id}
                  to={`/movie/${movie.id}`}
                  className="block group"
                >
                  <div className="aspect-[2/3] rounded-lg overflow-hidden bg-gray-800 mb-2">
                    {movie.poster_path ? (
                      <img
                        src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
                        alt={movie.title}
                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-200"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-500">
                        No Image
                      </div>
                    )}
                  </div>
                  <h3 className="text-sm font-medium truncate group-hover:text-red-500 transition-colors">
                    {movie.title}
                  </h3>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MoviePlayer;
