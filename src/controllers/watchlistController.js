/** @format */
import { prisma } from '../config/db.js';

const addToWatchlist = async (req, res) => {
  const { movieId, status, rating, notes } = req.body;
  const movie = await prisma.movie.findUnique({ where: { id: movieId } });
  if (!movie) {
    return res.status(404).json({ message: 'Movie not found' });
  }
  const existingEntry = await prisma.watchlistItems.findUnique({
    where: {
      userId_movieId: {
        userId: req.user.id,
        movieId,
      },
    },
  });
  if (existingEntry) {
    return res.status(400).json({ message: 'Movie already in watchlist' });
  }
  const watchlistEntry = await prisma.watchlistItems.create({
    data: {
      userId: req.user.id,
      movieId,
      status: status || 'PLANNED',
      rating,
      notes,
    },
  });
  res.status(201).json({ status: 'success', data: watchlistEntry });
};

export { addToWatchlist };
