import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import {
  PlayIcon,
  StarIcon,
  ClockIcon,
  CalendarIcon,
} from "@heroicons/react/24/solid";

const MovieDetails = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMovieDetails = async () => {
      try {
        const apiKey = import.meta.env.VITE_TMDB_API_KEY;
        const response = await axios.get(
          `https://api.themoviedb.org/3/movie/${id}?api_key=${apiKey}&language=en-US&append_to_response=credits,videos`
        );
        setMovie(response.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching movie details:", error);
        setLoading(false);
      }
    };

    fetchMovieDetails();
  }, [id]);

  if (loading || !movie) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-600"></div>
      </div>
    );
  }

  return (
    <div className="pt-16 pb-8">
      {/* Movie Banner */}
      <div className="relative h-[60vh] w-full">
        <div className="absolute inset-0">
          <img
            src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`}
            alt={movie.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/70"></div>
        </div>
      </div>

      {/* Movie Info */}
      <div className="container mx-auto px-4 -mt-32 relative">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Poster */}
          <div className="w-64 flex-shrink-0">
            <img
              src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
              alt={movie.title}
              className="w-full rounded-lg shadow-lg"
            />
            <Link
              to={`/player/${movie.id}`}
              className="mt-4 w-full flex items-center justify-center bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg transition-colors group"
            >
              <PlayIcon className="w-6 h-6 mr-2 group-hover:scale-110 transition-transform" />
              Watch Now
            </Link>
          </div>

          {/* Details */}
          <div className="flex-1">
            <h1 className="text-4xl font-bold mb-4">{movie.title}</h1>

            {/* Movie Stats */}
            <div className="flex flex-wrap items-center gap-4 mb-6 text-sm">
              <div className="flex items-center">
                <StarIcon className="w-5 h-5 text-yellow-400 mr-1" />
                <span className="font-semibold">
                  {movie.vote_average.toFixed(1)}
                </span>
                <span className="text-gray-400 ml-1">
                  ({movie.vote_count.toLocaleString()} reviews)
                </span>
              </div>
              <div className="flex items-center text-gray-400">
                <ClockIcon className="w-5 h-5 mr-1" />
                <span>{movie.runtime} min</span>
              </div>
              <div className="flex items-center text-gray-400">
                <CalendarIcon className="w-5 h-5 mr-1" />
                <span>{new Date(movie.release_date).getFullYear()}</span>
              </div>
            </div>

            {/* Genres */}
            <div className="mb-6">
              <div className="flex flex-wrap gap-2">
                {movie.genres.map((genre) => (
                  <span
                    key={genre.id}
                    className="px-3 py-1 bg-gray-800 rounded-full text-sm"
                  >
                    {genre.name}
                  </span>
                ))}
              </div>
            </div>

            {/* Overview */}
            <div className="mb-8">
              <h2 className="text-xl font-semibold mb-2">Overview</h2>
              <p className="text-gray-300 leading-relaxed">{movie.overview}</p>
            </div>

            {/* Cast */}
            <div>
              <h2 className="text-xl font-semibold mb-4">Top Cast</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {movie.credits.cast.slice(0, 5).map((actor) => (
                  <div key={actor.id} className="text-center">
                    <div className="aspect-[2/3] rounded-lg overflow-hidden mb-2">
                      <img
                        src={
                          actor.profile_path
                            ? `https://image.tmdb.org/t/p/w300${actor.profile_path}`
                            : "https://via.placeholder.com/300x450?text=No+Image"
                        }
                        alt={actor.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <h3 className="font-medium text-sm">{actor.name}</h3>
                    <p className="text-sm text-gray-400">{actor.character}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;
