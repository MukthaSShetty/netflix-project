import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
const OMDB_API_KEY = import.meta.env.VITE_OMDB_API_KEY || '1f211d79';
const OMDB_BASE_URL = 'https://www.omdbapi.com/';

export const searchMovies = async (query) => {
  try {
    const response = await axios.get(OMDB_BASE_URL, {
      params: {
        apikey: OMDB_API_KEY,
        s: query,
        type: 'movie'
      }
    });

    if (response.data.Response === 'True') {
      return { success: true, movies: response.data.Search };
    } else {
      return { success: false, message: response.data.Error || 'No movies found' };
    }
  } catch (error) {
    return { success: false, message: 'Failed to fetch movies' };
  }
};

export const getMovieDetails = async (imdbID) => {
  try {
    const response = await axios.get(OMDB_BASE_URL, {
      params: {
        apikey: OMDB_API_KEY,
        i: imdbID,
        plot: 'full'
      }
    });

    if (response.data.Response === 'True') {
      return { success: true, movie: response.data };
    } else {
      return { success: false, message: response.data.Error || 'Movie not found' };
    }
  } catch (error) {
    return { success: false, message: 'Failed to fetch movie details' };
  }
};

export const addFavorite = async (movieId) => {
  try {
    const response = await axios.post(
      `${API_URL}/movies/favorites`,
      { movieId },
      { withCredentials: true }
    );
    return { success: true, data: response.data };
  } catch (error) {
    return {
      success: false,
      message: error.response?.data?.message || 'Failed to add favorite'
    };
  }
};

export const removeFavorite = async (movieId) => {
  try {
    const response = await axios.delete(
      `${API_URL}/movies/favorites`,
      {
        data: { movieId },
        withCredentials: true
      }
    );
    return { success: true, data: response.data };
  } catch (error) {
    return {
      success: false,
      message: error.response?.data?.message || 'Failed to remove favorite'
    };
  }
};

export const getFavorites = async () => {
  try {
    const response = await axios.get(
      `${API_URL}/movies/favorites`,
      { withCredentials: true }
    );
    return { success: true, favorites: response.data.favoriteMovies };
  } catch (error) {
    return {
      success: false,
      message: error.response?.data?.message || 'Failed to fetch favorites'
    };
  }
};
