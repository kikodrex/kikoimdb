import { Link } from "react-router-dom";

const Profile = () => {
  const favoriteMovies = [
    { id: 157336, title: "Interstellar" },
    { id: 286217, title: "The Martian" },
    { id: 238, title: "The Godfather" },
    { id: 278, title: "The Shawshank Redemption" },
  ];

  return (
    <div className="min-h-screen bg-gray-900 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Profile Header */}
        <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
          {/* Profile Image */}
          <div className="w-48 h-48 rounded-lg overflow-hidden shadow-xl flex-shrink-0 ring-2 ring-gray-700">
            <img
              src="/bismay.jpg"
              alt="Bibhabasu Bismay"
              className="w-full h-full object-cover object-top"
            />
          </div>

          {/* Basic Info */}
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-2xl sm:text-3xl font-bold mb-4">
              Bibhabasu Bismay Kumar Naik
            </h1>
            <div className="text-gray-400 space-y-3">
              <p className="flex items-center justify-center md:justify-start gap-2">
                <span className="text-xl">📍</span> Keonjhar, Odisha
              </p>
              <p className="flex items-center justify-center md:justify-start gap-2">
                <span className="text-xl">🎓</span> Pursuing Electrical
                Engineering
              </p>
              <p className="flex items-center justify-center md:justify-start gap-2">
                <span className="text-xl">🏛️</span> National Institute of
                Technology, Jamshedpur (2023-2027)
              </p>
            </div>
            <div className="flex justify-center md:justify-start gap-4 mt-6">
              <a
                href="https://github.com/its-bismay"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-800 hover:bg-gray-700 text-white px-4 py-2 rounded-lg transition-colors flex items-center gap-2 hover:scale-105 transform duration-200"
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    fillRule="evenodd"
                    d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                    clipRule="evenodd"
                  />
                </svg>
                GitHub
              </a>
              <a
                href="https://www.instagram.com/bismay_33"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-800 hover:bg-gray-700 text-white px-4 py-2 rounded-lg transition-colors flex items-center gap-2 hover:scale-105 transform duration-200"
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    fillRule="evenodd"
                    d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z"
                    clipRule="evenodd"
                  />
                </svg>
                Instagram
              </a>
            </div>
          </div>
        </div>

        {/* Hobbies Section */}
        <div className="mt-12 sm:mt-16">
          <h2 className="text-2xl font-bold mb-6 text-center md:text-left">
            Hobbies
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            <div className="bg-gray-800/50 p-6 rounded-lg hover:bg-gray-800/70 transition-colors">
              <h3 className="font-semibold mb-3 flex items-center gap-2">
                <span className="text-2xl">🎲</span> Rubik&apos;s Cube
              </h3>
              <p className="text-gray-400 text-sm">
                Passionate about solving Rubik&apos;s cubes and similar puzzles.
              </p>
            </div>
            <div className="bg-gray-800/50 p-6 rounded-lg hover:bg-gray-800/70 transition-colors">
              <h3 className="font-semibold mb-3 flex items-center gap-2">
                <span className="text-2xl">🤖</span> Robotics
              </h3>
              <p className="text-gray-400 text-sm">
                Interested in building and programming robots.
              </p>
            </div>
            <div className="bg-gray-800/50 p-6 rounded-lg hover:bg-gray-800/70 transition-colors">
              <h3 className="font-semibold mb-3 flex items-center gap-2">
                <span className="text-2xl">🎬</span> Cinema
              </h3>
              <p className="text-gray-400 text-sm">
                Love watching different genres of movies and following MCU &
                DCU.
              </p>
            </div>
          </div>
        </div>

        {/* Cinema Section */}
        <div className="mt-12 sm:mt-16">
          <h2 className="text-2xl font-bold mb-4 text-center md:text-left">
            About My Love for Cinema
          </h2>
          <p className="text-gray-300 mb-8 text-center md:text-left">
            I love to watch different kinds of movies irrespective of the genre.
            Follow Marvel Cinematic Universe and DCU from the start.
          </p>

          {/* Favorite Movies */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {favoriteMovies.map((movie) => (
              <Link
                key={movie.id}
                to={`/movie/${movie.id}`}
                className="bg-gray-800/50 rounded-lg overflow-hidden hover:bg-gray-800/70 transition-all hover:scale-105 duration-200 group"
              >
                <div className="p-6">
                  <h3 className="font-medium group-hover:text-red-500 transition-colors text-center">
                    {movie.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>

          {/* Favorites Lists */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mt-12">
            {/* Favorite Actors */}
            <div className="text-center md:text-left">
              <h3 className="text-xl font-semibold mb-4">Favorite Actors</h3>
              <ul className="space-y-2">
                {[
                  "Robert Downey Jr.",
                  "Andrew Garfield",
                  "Christian Bale",
                  "Matt Damon",
                  "Willem Dafoe",
                ].map((actor) => (
                  <li
                    key={actor}
                    className="text-gray-400 hover:text-white transition-colors hover:scale-105 transform duration-200"
                  >
                    {actor}
                  </li>
                ))}
              </ul>
            </div>

            {/* Favorite Actresses */}
            <div className="text-center md:text-left">
              <h3 className="text-xl font-semibold mb-4">Favorite Actresses</h3>
              <ul className="space-y-2">
                {[
                  "Anne Hathaway",
                  "Emily Blunt",
                  "Rachel McAdams",
                  "Meryl Streep",
                  "Emma Stone",
                  "Keira Knightley",
                ].map((actress) => (
                  <li
                    key={actress}
                    className="text-gray-400 hover:text-white transition-colors hover:scale-105 transform duration-200"
                  >
                    {actress}
                  </li>
                ))}
              </ul>
            </div>

            {/* Favorite Directors */}
            <div className="text-center md:text-left">
              <h3 className="text-xl font-semibold mb-4">Favorite Directors</h3>
              <ul className="space-y-2">
                {[
                  "Christopher Nolan",
                  "Steven Spielberg",
                  "Martin Scorsese",
                  "S. S. Rajamouli",
                  "Imtiaz Ali",
                ].map((director) => (
                  <li
                    key={director}
                    className="text-gray-400 hover:text-white transition-colors hover:scale-105 transform duration-200"
                  >
                    {director}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
