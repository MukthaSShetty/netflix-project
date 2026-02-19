const MovieCard = ({ movie, onClick }) => {
  return (
    <div
      onClick={onClick}
      className="group relative cursor-pointer transform transition-transform hover:scale-105"
    >
      <div className="bg-netflix-gray rounded-lg overflow-hidden shadow-lg">
        {movie.Poster && movie.Poster !== 'N/A' ? (
          <img
            src={movie.Poster}
            alt={movie.Title}
            className="w-full h-80 object-cover"
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/300x450?text=No+Image';
            }}
          />
        ) : (
          <div className="w-full h-80 bg-netflix-gray flex items-center justify-center">
            <span className="text-gray-500">No Image</span>
          </div>
        )}
        <div className="p-4">
          <h3 className="text-white font-semibold text-lg mb-1 truncate">
            {movie.Title}
          </h3>
          <div className="flex items-center justify-between text-sm text-gray-400">
            <span>{movie.Year}</span>
            <span className="bg-netflix-red text-white px-2 py-1 rounded text-xs">
              {movie.Type}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
