import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import { PlayIcon, StarIcon } from "@heroicons/react/24/solid";

const SeriesDetails = () => {
  const { id } = useParams();
  const [series, setSeries] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState(1);
  const [seasonDetails, setSeasonDetails] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSeriesDetails = async () => {
      try {
        const apiKey = import.meta.env.VITE_TMDB_API_KEY;
        const response = await axios.get(
          `https://api.themoviedb.org/3/tv/${id}?api_key=${apiKey}&language=en-US`
        );
        setSeries(response.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching series details:", error);
        setLoading(false);
      }
    };

    fetchSeriesDetails();
  }, [id]);

  useEffect(() => {
    const fetchSeasonDetails = async () => {
      if (!series) return;

      try {
        const apiKey = import.meta.env.VITE_TMDB_API_KEY;
        const response = await axios.get(
          `https://api.themoviedb.org/3/tv/${id}/season/${selectedSeason}?api_key=${apiKey}&language=en-US`
        );
        setSeasonDetails(response.data);
      } catch (error) {
        console.error("Error fetching season details:", error);
      }
    };

    fetchSeasonDetails();
  }, [id, selectedSeason, series]);

  if (loading || !series) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-600"></div>
      </div>
    );
  }

  return (
    <div className="pt-16">
      {/* Series Banner */}
      <div className="relative h-[60vh] w-full">
        <div className="absolute inset-0">
          <img
            src={`https://image.tmdb.org/t/p/original${series.backdrop_path}`}
            alt={series.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/70"></div>
        </div>
      </div>

      {/* Series Info */}
      <div className="container mx-auto px-4 -mt-32 relative">
        <div className="flex flex-col md:flex-row gap-8">
          <div className="w-64 flex-shrink-0">
            <img
              src={`https://image.tmdb.org/t/p/w500${series.poster_path}`}
              alt={series.name}
              className="w-full rounded-lg shadow-lg"
            />
          </div>
          <div className="flex-1">
            <h1 className="text-4xl font-bold mb-4">{series.name}</h1>
            <div className="flex items-center gap-4 mb-4">
              <div className="flex items-center">
                <StarIcon className="w-5 h-5 text-yellow-400 mr-1" />
                <span>{series.vote_average.toFixed(1)}</span>
              </div>
              <span className="text-gray-400">
                {series.first_air_date?.split("-")[0]}
              </span>
              <span className="text-gray-400">
                {series.number_of_seasons} Seasons
              </span>
            </div>
            <div className="mb-6">
              <div className="flex flex-wrap gap-2 mb-4">
                {series.genres.map((genre) => (
                  <span
                    key={genre.id}
                    className="px-3 py-1 bg-gray-800 rounded-full text-sm"
                  >
                    {genre.name}
                  </span>
                ))}
              </div>
              <p className="text-lg text-gray-300">{series.overview}</p>
            </div>
          </div>
        </div>

        {/* Seasons Section */}
        <div className="mt-12">
          <h2 className="text-2xl font-semibold mb-4">Seasons</h2>
          <div className="flex flex-wrap gap-2 mb-8">
            {Array.from(
              { length: series.number_of_seasons },
              (_, i) => i + 1
            ).map((seasonNum) => (
              <button
                key={seasonNum}
                onClick={() => setSelectedSeason(seasonNum)}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  selectedSeason === seasonNum
                    ? "bg-red-600 text-white"
                    : "bg-gray-800 text-gray-300 hover:bg-gray-700"
                }`}
              >
                Season {seasonNum}
              </button>
            ))}
          </div>
        </div>

        {/* Episodes Section */}
        <div className="mt-8">
          <h3 className="text-xl font-bold mb-4">Episodes</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {seasonDetails?.episodes.map((episode) => (
              <Link
                key={episode.id}
                to={`/player/${id}/${selectedSeason}/${episode.episode_number}`}
                className="bg-gray-800/50 rounded-lg overflow-hidden hover:bg-gray-700/50 transition-all hover:scale-[1.02] group"
              >
                <div className="relative aspect-video">
                  <img
                    src={
                      episode.still_path
                        ? `https://image.tmdb.org/t/p/w300${episode.still_path}`
                        : `https://image.tmdb.org/t/p/w500${series.backdrop_path}`
                    }
                    alt={episode.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent">
                    <div className="absolute bottom-3 left-3">
                      <div className="flex items-center gap-2 text-sm">
                        <span className="bg-red-600 px-2 py-0.5 rounded text-xs font-medium">
                          EP {episode.episode_number}
                        </span>
                        {episode.runtime && (
                          <span className="text-gray-300 text-xs">
                            {episode.runtime} min
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <PlayIcon className="w-12 h-12 text-white" />
                  </div>
                </div>
                <div className="p-3">
                  <h4 className="font-medium text-sm mb-1 line-clamp-1">
                    {episode.name}
                  </h4>
                  <p className="text-xs text-gray-400 line-clamp-2">
                    {episode.overview || "No description available."}
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    {episode.vote_average > 0 && (
                      <div className="flex items-center text-xs text-gray-300">
                        <StarIcon className="w-3.5 h-3.5 text-yellow-400 mr-1" />
                        {episode.vote_average.toFixed(1)}
                      </div>
                    )}
                    {episode.air_date && (
                      <span className="text-xs text-gray-400">
                        {new Date(episode.air_date).toLocaleDateString()}
                      </span>
                    )}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SeriesDetails;
