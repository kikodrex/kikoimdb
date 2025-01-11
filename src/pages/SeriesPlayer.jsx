import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

const SeriesPlayer = () => {
  const { id, season, episode } = useParams();
  const [series, setSeries] = useState(null);
  const [seasonDetails, setSeasonDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const apiKey = import.meta.env.VITE_TMDB_API_KEY;

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [seriesRes, seasonRes] = await Promise.all([
          axios.get(
            `https://api.themoviedb.org/3/tv/${id}?api_key=${apiKey}&language=en-US`
          ),
          axios.get(
            `https://api.themoviedb.org/3/tv/${id}/season/${season}?api_key=${apiKey}&language=en-US`
          ),
        ]);

        setSeries(seriesRes.data);
        setSeasonDetails(seasonRes.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching data:", error);
        setLoading(false);
      }
    };

    fetchData();
  }, [id, season, apiKey]);

  if (loading || !series || !seasonDetails) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-600"></div>
      </div>
    );
  }

  const currentEpisode = seasonDetails.episodes.find(
    (ep) => ep.episode_number === parseInt(episode)
  );

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Fixed top spacing to prevent content from hiding under navbar */}
      <div className="h-16"></div>

      <div className="container mx-auto px-4 py-6">
        {/* Series and Episode Title */}
        <div className="max-w-4xl mx-auto mb-4">
          <h1 className="text-xl md:text-2xl font-bold">{series.name}</h1>
          <p className="text-gray-400 mt-1">
            Season {season}, Episode {episode} - {currentEpisode?.name}
          </p>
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
                src={`https://www.2embed.cc/embedtv/${id}&s=${season}&e=${episode}`}
                className="absolute top-0 left-0 w-full h-full"
                frameBorder="0"
                title={`${series.name} S${season}E${episode}`}
                allowFullScreen
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                webkitallowfullscreen="true"
                mozallowfullscreen="true"
              />
            </div>
          </div>
        </div>

        {/* Episode List */}
        <div className="max-w-4xl mx-auto">
          <h2 className="text-xl font-bold mb-4">Episodes</h2>
          <div className="grid gap-4">
            {seasonDetails.episodes.map((ep) => (
              <Link
                key={ep.id}
                to={`/player/${id}/${season}/${ep.episode_number}`}
                className={`block p-4 rounded-lg transition-colors ${
                  parseInt(episode) === ep.episode_number
                    ? "bg-red-600/20 ring-1 ring-red-500"
                    : "bg-gray-800/50 hover:bg-gray-800"
                }`}
              >
                <div className="flex items-start gap-4">
                  {ep.still_path ? (
                    <img
                      src={`https://image.tmdb.org/t/p/w300${ep.still_path}`}
                      alt={ep.name}
                      className="w-40 aspect-video rounded object-cover"
                    />
                  ) : (
                    <div className="w-40 aspect-video bg-gray-700 rounded flex items-center justify-center">
                      <span className="text-gray-500">No Preview</span>
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium">
                      {ep.episode_number}. {ep.name}
                    </h3>
                    <p className="text-sm text-gray-400 mt-1 line-clamp-2">
                      {ep.overview || "No description available."}
                    </p>
                    {parseInt(episode) === ep.episode_number && (
                      <span className="inline-block mt-2 text-sm text-red-500">
                        Now Playing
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

export default SeriesPlayer;
