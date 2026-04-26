/** @format */

import express from 'express';
const router = express.Router();

router.get('/', (req, res) => {
  res.json({ message: 'List of movies' });
});

router.post('/movies', (req, res) => {
  res.json({ message: 'Movie created' });
});

export default router;
