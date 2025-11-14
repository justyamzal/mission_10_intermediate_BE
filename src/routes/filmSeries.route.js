// src/routes/filmSeries.route.js
import { Router } from "express";
import {
  getFilmSeriesList,
  getFilmSeries,
  createFilmSeriesHandler,
  updateFilmSeriesHandler,
  deleteFilmSeriesHandler,
} from "../controllers/filmSeries.controller.js";

const router = Router();

router.get("/", getFilmSeriesList);             // GET /api/film-series
router.get("/:id", getFilmSeries);              // GET /api/film-series/:id
router.post("/", createFilmSeriesHandler);      // POST /api/film-series
router.patch("/:id", updateFilmSeriesHandler);  // PATCH /api/film-series/:id
router.delete("/:id", deleteFilmSeriesHandler); // DELETE /api/film-series/:id

export default router;
