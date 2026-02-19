import User from '../models/User.js';

export const addFavorite = async (req, res) => {
  try {
    const { movieId } = req.body;
    const user = await User.findById(req.user._id);

    if (!user.favoriteMovies.includes(movieId)) {
      user.favoriteMovies.push(movieId);
      await user.save();
    }

    res.json({ message: 'Movie added to favorites', favoriteMovies: user.favoriteMovies });
  } catch (error) {
    console.error('Add favorite error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const removeFavorite = async (req, res) => {
  try {
    const { movieId } = req.body;
    const user = await User.findById(req.user._id);

    user.favoriteMovies = user.favoriteMovies.filter(id => id !== movieId);
    await user.save();

    res.json({ message: 'Movie removed from favorites', favoriteMovies: user.favoriteMovies });
  } catch (error) {
    console.error('Remove favorite error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const getFavorites = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('favoriteMovies');
    res.json({ favoriteMovies: user.favoriteMovies });
  } catch (error) {
    console.error('Get favorites error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
