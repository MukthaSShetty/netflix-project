import { useEffect, useState } from 'react';
import { getMovieDetails } from '../services/api';
import { addFavorite, removeFavorite, getFavorites } from '../services/api';

const MovieModal = ({ movie, isOpen, onClose }) => {
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isFavorite, setIsFavorite] = useState(false);
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    if (isOpen && movie) {
      fetchDetails();
      fetchFavorites();
    }
  }, [isOpen, movie]);

  useEffect(() => {
    if (movie && favorites.length > 0) {
      setIsFavorite(favorites.includes(movie.imdbID));
    }
  }, [movie, favorites]);

  const fetchDetails = async () => {
    setLoading(true);
    const result = await getMovieDetails(movie.imdbID);
    if (result.success) {
      setDetails(result.movie);
    }
    setLoading(false);
  };

  const fetchFavorites = async () => {
    const result = await getFavorites();
    if (result.success) {
      setFavorites(result.favorites);
    }
  };

  const handleFavoriteToggle = async () => {
    if (isFavorite) {
      const result = await removeFavorite(movie.imdbID);
      if (result.success) {
        setIsFavorite(false);
        setFavorites(favorites.filter(id => id !== movie.imdbID));
      }
    } else {
      const result = await addFavorite(movie.imdbID);
      if (result.success) {
        setIsFavorite(true);
        setFavorites([...favorites, movie.imdbID]);
      }
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div
        className="bg-netflix-dark rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {loading ? (
          <div className="flex items-center justify-center h-96">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-netflix-red"></div>
          </div>
        ) : details ? (
          <div className="p-6">
            <div className="flex justify-between items-start mb-4">
              <h2 className="text-3xl font-bold text-white">{details.Title}</h2>
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-white text-2xl"
              >
                ×
              </button>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              {details.Poster && details.Poster !== 'N/A' && (
                <img
                  src={details.Poster}
                  alt={details.Title}
                  className="w-full rounded-lg"
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/300x450?text=No+Image';
                  }}
                />
              )}
              <div>
                <div className="mb-4">
                  <button
                    onClick={handleFavoriteToggle}
                    className={`px-4 py-2 rounded transition-colors ${
                      isFavorite
                        ? 'bg-yellow-500 hover:bg-yellow-600 text-white'
                        : 'bg-netflix-red hover:bg-red-700 text-white'
                    }`}
                  >
                    {isFavorite ? '★ Remove from Favorites' : '☆ Add to Favorites'}
                  </button>
                </div>
                <div className="space-y-2 text-gray-300">
                  <p><span className="font-semibold text-white">Year:</span> {details.Year}</p>
                  <p><span className="font-semibold text-white">Rated:</span> {details.Rated}</p>
                  <p><span className="font-semibold text-white">Runtime:</span> {details.Runtime}</p>
                  <p><span className="font-semibold text-white">Genre:</span> {details.Genre}</p>
                  <p><span className="font-semibold text-white">Director:</span> {details.Director}</p>
                  <p><span className="font-semibold text-white">Actors:</span> {details.Actors}</p>
                  <p><span className="font-semibold text-white">IMDB Rating:</span> {details.imdbRating}/10</p>
                </div>
              </div>
            </div>

            <div className="mb-4">
              <h3 className="text-xl font-semibold text-white mb-2">Plot</h3>
              <p className="text-gray-300">{details.Plot}</p>
            </div>

            {details.Ratings && details.Ratings.length > 0 && (
              <div>
                <h3 className="text-xl font-semibold text-white mb-2">Ratings</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {details.Ratings.map((rating, index) => (
                    <div key={index} className="bg-netflix-gray p-3 rounded">
                      <p className="text-netflix-red font-semibold">{rating.Source}</p>
                      <p className="text-white">{rating.Value}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="p-6 text-center text-gray-400">
            Failed to load movie details
          </div>
        )}
      </div>
    </div>
  );
};

export default MovieModal;
