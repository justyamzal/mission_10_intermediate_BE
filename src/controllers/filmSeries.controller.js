// src/controllers/filmSeries.controller.js

import {
  getAllFilmSeries,
  getFilmSeriesById,
  createFilmSeries,
  updateFilmSeries,
  deleteFilmSeries,
} from "../models/filmSeries.model.js";

export async function getFilmSeriesList(req, res, next) {
  try {
    const list = await getAllFilmSeries();
    res.json(list);
  } catch (err) {
    next(err);
  }
}

export async function getFilmSeries(req, res, next) {
  try {
    const id = Number(req.params.id);
    const film = await getFilmSeriesById(id);

    if (!film) {
      return res.status(404).json({ message: "Film/Series not found" });
    }

    res.json(film);
  } catch (err) {
    next(err);
  }
}

export async function createFilmSeriesHandler(req, res, next) {
  try {
    const { film_series_title, category } = req.body;

    if (!film_series_title || !category) {
      return res.status(400).json({
        message: "film_series_title and category are required",
      });
    }

    const film = await createFilmSeries(req.body);
    res.status(201).json(film);
  } catch (err) {
    next(err);
  }
}

export async function updateFilmSeriesHandler(req, res, next) {
  try {
    const id = Number(req.params.id);
    const existing = await getFilmSeriesById(id);

    if (!existing) {
      return res.status(404).json({ message: "Film/Series not found" });
    }

    const film = await updateFilmSeries(id, req.body);
    res.json(film);
  } catch (err) {
    next(err);
  }
}

export async function deleteFilmSeriesHandler(req, res, next) {
  try {
    const id = Number(req.params.id);
    const existing = await getFilmSeriesById(id);

    if (!existing) {
      return res.status(404).json({ message: "Film/Series not found" });
    }

    await deleteFilmSeries(id);
    res.status(204).end();
  } catch (err) {
    next(err);
  }
}