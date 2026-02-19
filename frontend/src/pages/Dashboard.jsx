import { useState, useEffect } from 'react';
import { useDebounce } from '../hooks/useDebounce';
import { searchMovies } from '../services/api';
import Navbar from '../components/Navbar';
import MovieCard from '../components/MovieCard';
import MovieModal from '../components/MovieModal';
import LoadingSpinner from '../components/LoadingSpinner';

const Dashboard = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const debouncedSearch = useDebounce(searchQuery, 500);

  useEffect(() => {
    if (debouncedSearch.trim().length >= 3) {
      fetchMovies(debouncedSearch);
    } else if (debouncedSearch.trim().length === 0) {
      setMovies([]);
      setError('');
    }
  }, [debouncedSearch]);

  const fetchMovies = async (query) => {
    setLoading(true);
    setError('');
    const result = await searchMovies(query);
    setLoading(false);

    if (result.success) {
      setMovies(result.movies);
    } else {
      setError(result.message);
      setMovies([]);
    }
  };

  const handleMovieClick = (movie) => {
    setSelectedMovie(movie);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedMovie(null);
  };

  return (
    <div className="min-h-screen bg-netflix-black">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-white mb-4">Search Movies</h2>
          <div className="relative">
            <input
              type="text"
              placeholder="Search for movies (min 3 characters)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-3 bg-netflix-gray border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-netflix-red"
            />
            {loading && (
              <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-netflix-red"></div>
              </div>
            )}
          </div>
          {error && (
            <p className="mt-2 text-red-400">{error}</p>
          )}
        </div>

        {loading && movies.length === 0 ? (
          <LoadingSpinner />
        ) : movies.length > 0 ? (
          <>
            <h3 className="text-xl font-semibold text-white mb-4">
              Found {movies.length} movie{movies.length !== 1 ? 's' : ''}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {movies.map((movie) => (
                <MovieCard
                  key={movie.imdbID}
                  movie={movie}
                  onClick={() => handleMovieClick(movie)}
                />
              ))}
            </div>
          </>
        ) : searchQuery.trim().length >= 3 && !loading ? (
          <div className="text-center py-12">
            <p className="text-gray-400 text-lg">No movies found. Try a different search term.</p>
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-400 text-lg">Start searching for movies above!</p>
          </div>
        )}

        {selectedMovie && (
          <MovieModal
            movie={selectedMovie}
            isOpen={isModalOpen}
            onClose={handleCloseModal}
          />
        )}
      </div>
    </div>
  );
};

export default Dashboard;
