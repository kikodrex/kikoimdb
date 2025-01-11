import { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { PlayIcon, StarIcon } from "@heroicons/react/24/solid";

const TvShows = () => {
  const [series, setSeries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSeries = async () => {
      try {
        const apiKey = import.meta.env.VITE_TMDB_API_KEY;
        const response = await axios.get(
          `https://api.themoviedb.org/3/tv/top_rated?api_key=${apiKey}`
        );
        setSeries(response.data.results);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching TV shows:", error);
        setLoading(false);
      }
    };

    fetchSeries();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-600"></div>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-12">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold mb-8">TV Shows</h1>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 px-0.5">
          {series.map((show) => (
            <Link
              key={show.id}
              to={`/tv/${show.id}`}
              className="block group/card"
            >
              <div className="relative aspect-[2/3] rounded-lg overflow-hidden mb-2">
                <img
                  src={`https://image.tmdb.org/t/p/w500${show.poster_path}`}
                  alt={show.name}
                  className="w-full h-full object-cover transform group-hover/card:scale-105 transition duration-300"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover/card:opacity-100 transition-opacity flex items-center justify-center">
                  <PlayIcon className="w-12 h-12 text-white" />
                </div>
                <div className="absolute top-2 right-2 bg-black/60 px-2 py-1 rounded-md flex items-center gap-1">
                  <StarIcon className="w-4 h-4 text-yellow-400" />
                  <span className="text-sm font-semibold">
                    {show.vote_average.toFixed(1)}
                  </span>
                </div>
              </div>
              <h3 className="font-medium text-sm truncate">{show.name}</h3>
              <p className="text-gray-400 text-sm">
                {new Date(show.first_air_date).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TvShows;
