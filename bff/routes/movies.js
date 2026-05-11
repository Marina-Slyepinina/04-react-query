import express from "express";
import { searchMovies } from "../services/tmdb.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const { query, page } = req.query;

    const movies = await searchMovies(query, page);

    res.json(movies);
  } catch (error) {
    res.status(500).json({ message: "Помилка сервера" });
  }
});

export default router;
