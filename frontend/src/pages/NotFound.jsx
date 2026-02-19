import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-netflix-black px-4">
      <div className="text-center">
        <h1 className="text-9xl font-bold text-netflix-red mb-4">404</h1>
        <h2 className="text-3xl font-semibold text-white mb-4">Page Not Found</h2>
        <p className="text-gray-400 mb-8">
          The page you're looking for doesn't exist.
        </p>
        <Link
          to="/dashboard"
          className="bg-netflix-red hover:bg-red-700 text-white px-6 py-3 rounded transition-colors inline-block"
        >
          Go to Dashboard
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
