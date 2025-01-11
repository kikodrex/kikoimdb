import { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import {
  PlayIcon,
  StarIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from "@heroicons/react/24/solid";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, EffectFade, Pagination } from "swiper/modules";
import PropTypes from "prop-types";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/effect-fade";
import "swiper/css/pagination";
import "../components/HeroSlider.css";
import "../components/MovieCarousel.css";

const MovieCarousel = ({ title, movies }) => {
  // Create unique IDs for navigation buttons
  const carouselId = title.toLowerCase().replace(/\s+/g, "-");
  const prevButtonClass = `prev-button-${carouselId}`;
  const nextButtonClass = `next-button-${carouselId}`;

  return (
    <div className="relative group">
      <h2 className="text-2xl font-bold mb-6">{title}</h2>
      <div className="absolute top-0 right-0 space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          className={`${prevButtonClass} nav-button bg-gray-900/50 hover:bg-red-600/80 p-2 rounded-full transition-colors`}
        >
          <ChevronLeftIcon className="w-6 h-6" />
        </button>
        <button
          className={`${nextButtonClass} nav-button bg-gray-900/50 hover:bg-red-600/80 p-2 rounded-full transition-colors`}
        >
          <ChevronRightIcon className="w-6 h-6" />
        </button>
      </div>
      <Swiper
        modules={[Navigation]}
        navigation={{
          prevEl: `.${prevButtonClass}`,
          nextEl: `.${nextButtonClass}`,
        }}
        slidesPerView={2}
        spaceBetween={16}
        breakpoints={{
          640: { slidesPerView: 3, spaceBetween: 16 },
          768: { slidesPerView: 4, spaceBetween: 20 },
          1024: { slidesPerView: 5, spaceBetween: 24 },
          1280: { slidesPerView: 6, spaceBetween: 24 },
        }}
        className="movie-carousel"
      >
        {movies.map((movie) => (
          <SwiperSlide key={movie.id}>
            <Link to={`/movie/${movie.id}`} className="block group/card">
              <div className="relative aspect-[2/3] rounded-lg overflow-hidden mb-2">
                <img
                  src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                  alt={movie.title}
                  className="w-full h-full object-cover transform group-hover/card:scale-105 transition duration-300"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover/card:opacity-100 transition-opacity flex items-center justify-center">
                  <PlayIcon className="w-12 h-12 text-white" />
                </div>
                {title === "Highest Rated Movies" && (
                  <div className="absolute top-2 right-2 bg-black/60 px-2 py-1 rounded-md flex items-center gap-1">
                    <StarIcon className="w-4 h-4 text-yellow-400" />
                    <span className="text-sm font-semibold">
                      {movie.vote_average.toFixed(1)}
                    </span>
                  </div>
                )}
              </div>
              <h3 className="font-medium text-sm truncate">{movie.title}</h3>
              <p className="text-gray-400 text-sm">
                {new Date(movie.release_date).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </p>
            </Link>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

MovieCarousel.propTypes = {
  title: PropTypes.string.isRequired,
  movies: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      title: PropTypes.string.isRequired,
      poster_path: PropTypes.string,
      vote_average: PropTypes.number,
      release_date: PropTypes.string,
    })
  ).isRequired,
};

const SeriesGrid = ({ series }) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 px-0.5">
      {series.slice(0, 10).map((show) => (
        <Link key={show.id} to={`/tv/${show.id}`} className="block group/card">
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
  );
};

SeriesGrid.propTypes = {
  series: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      name: PropTypes.string.isRequired,
      poster_path: PropTypes.string,
      vote_average: PropTypes.number,
      first_air_date: PropTypes.string,
    })
  ).isRequired,
};

const Home = () => {
  const [trendingMovies, setTrendingMovies] = useState([]);
  const [recentMovies, setRecentMovies] = useState([]);
  const [topRatedMovies, setTopRatedMovies] = useState([]);
  const [topRatedSeries, setTopRatedSeries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const apiKey = import.meta.env.VITE_TMDB_API_KEY;
        const [trendingRes, recentRes, topRatedRes, seriesRes] =
          await Promise.all([
            axios.get(
              `https://api.themoviedb.org/3/trending/movie/day?api_key=${apiKey}`
            ),
            axios.get(
              `https://api.themoviedb.org/3/movie/now_playing?api_key=${apiKey}`
            ),
            axios.get(
              `https://api.themoviedb.org/3/movie/top_rated?api_key=${apiKey}`
            ),
            axios.get(
              `https://api.themoviedb.org/3/tv/top_rated?api_key=${apiKey}`
            ),
          ]);

        setTrendingMovies(trendingRes.data.results);
        setRecentMovies(recentRes.data.results);
        setTopRatedMovies(topRatedRes.data.results);
        setTopRatedSeries(seriesRes.data.results);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching movies:", error);
        setLoading(false);
      }
    };

    fetchMovies();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-600"></div>
      </div>
    );
  }

  return (
    <div className="pt-16">
      {/* Hero Section with Carousel */}
      <div className="relative">
        <Swiper
          modules={[Autoplay, Navigation, EffectFade, Pagination]}
          effect="fade"
          navigation
          pagination={{
            clickable: true,
            dynamicBullets: true,
          }}
          autoplay={{
            delay: 5000,
            disableOnInteraction: false,
          }}
          loop={true}
          className="h-[70vh] w-full"
        >
          {trendingMovies.map((movie) => (
            <SwiperSlide key={movie.id}>
              <div className="relative h-full w-full">
                <div className="absolute inset-0">
                  <img
                    src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`}
                    alt={movie.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/70"></div>
                </div>
                <div className="relative h-full flex items-center">
                  <div className="container mx-auto px-4 hero-content">
                    <h1 className="hero-title text-4xl md:text-6xl font-bold mb-4 max-w-4xl">
                      {movie.title}
                    </h1>
                    <div className="hero-rating flex items-center gap-2 mb-4">
                      <div className="flex items-center gap-1">
                        <StarIcon className="w-5 h-5 text-yellow-400" />
                        <span className="text-lg font-semibold">
                          {movie.vote_average.toFixed(1)}
                        </span>
                      </div>
                      <span className="text-gray-400 text-sm hidden sm:inline">
                        ({movie.vote_count.toLocaleString()} reviews)
                      </span>
                      <span className="mx-2 text-gray-400 hidden sm:inline">
                        •
                      </span>
                      <span className="text-gray-400">
                        {new Date(movie.release_date).getFullYear()}
                      </span>
                    </div>
                    <p className="hero-overview text-lg max-w-2xl mb-6 line-clamp-3 sm:line-clamp-2">
                      {movie.overview}
                    </p>
                    <Link
                      to={`/movie/${movie.id}`}
                      className="hero-button inline-flex items-center bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition"
                    >
                      <PlayIcon className="w-6 h-6 mr-2" />
                      Watch Now
                    </Link>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Movie Sections */}
      <div className="space-y-12 py-12">
        {/* Recent Movies Section */}
        <section className="container mx-auto px-4">
          <MovieCarousel title="Recent Movies" movies={recentMovies} />
        </section>

        {/* Top Rated Movies Section */}
        <section className="container mx-auto px-4">
          <MovieCarousel title="Highest Rated Movies" movies={topRatedMovies} />
        </section>

        {/* Top Rated Series Section */}
        <section className="container mx-auto px-4">
          <div className="mt-12">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold">Highest Rated TV Shows</h2>
              <Link to="/series" className="text-red-600 hover:text-red-500">
                View All
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 px-0.5">
              {topRatedSeries?.slice(0, 10).map((series) => (
                <Link
                  key={series.id}
                  to={`/series/${series.id}`}
                  className="block group/card"
                >
                  <div className="relative aspect-[2/3] rounded-lg overflow-hidden mb-2">
                    <img
                      src={`https://image.tmdb.org/t/p/w500${series.poster_path}`}
                      alt={series.name}
                      className="w-full h-full object-cover transform group-hover/card:scale-105 transition duration-300"
                    />
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover/card:opacity-100 transition-opacity flex items-center justify-center">
                      <PlayIcon className="w-12 h-12 text-white" />
                    </div>
                    <div className="absolute top-2 right-2 bg-black/60 px-2 py-1 rounded-md flex items-center gap-1">
                      <StarIcon className="w-4 h-4 text-yellow-400" />
                      <span className="text-sm font-semibold">
                        {series.vote_average.toFixed(1)}
                      </span>
                    </div>
                  </div>
                  <h3 className="font-medium text-sm truncate">
                    {series.name}
                  </h3>
                  <p className="text-gray-400 text-sm">
                    {new Date(series.first_air_date).toLocaleDateString(
                      "en-US",
                      {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      }
                    )}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Home;
