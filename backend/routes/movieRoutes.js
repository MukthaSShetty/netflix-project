import express from 'express';
import { addFavorite, removeFavorite, getFavorites } from '../controllers/movieController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/favorites', protect, addFavorite);
router.delete('/favorites', protect, removeFavorite);
router.get('/favorites', protect, getFavorites);

export default router;
