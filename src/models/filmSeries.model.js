// src/models/filmSeries.model.js

import { q } from "../db/connection.js";

/**
 * Ambil semua film/series
 */
export async function getAllFilmSeries() {
  return q(
    `SELECT 
        fs.film_series_id,
        fs.genre_id,
        fs.film_series_title,
        fs.category,
        fs.thumbnails,
        fs.background,
        fs.release_year,
        fs.age_rating,
        fs.description,
        fs.cast,
        fs.director,
        fs.total_episodes,
        fs.rating,
        fs.is_premium,
        g.genre_name AS genre_name
     FROM film_series fs
     LEFT JOIN genres g ON g.genre_id = fs.genre_id
     ORDER BY fs.film_series_id DESC`
  );
}

/**
 * Ambil satu film/series berdasarkan ID
 */
export async function getFilmSeriesById(id) {
  const rows = await q(
    `SELECT 
        fs.film_series_id,
        fs.genre_id,
        fs.film_series_title,
        fs.category,
        fs.thumbnails,
        fs.background,
        fs.release_year,
        fs.age_rating,
        fs.description,
        fs.cast,
        fs.director,
        fs.total_episodes,
        fs.rating,
        fs.is_premium,
        g.genre_name AS genre_name
     FROM film_series fs
     LEFT JOIN genres g ON g.genre_id = fs.genre_id
     WHERE fs.film_series_id = :id`,
    { id }
  );

  return rows[0] || null;
}

/**
 * Create / INSERT film_series baru
 */
export async function createFilmSeries(data) {
  const {
    film_series_title,
    category,
    thumbnails,
    background,
    release_year,
    age_rating,
    description,
    cast,
    director,
    total_episodes,
    rating,
    is_premium,
    genre_id,
  } = data;

  const result = await q(
    `INSERT INTO film_series (
        film_series_title,
        category,
        thumbnails,
        background,
        release_year,
        age_rating,
        description,
        cast,
        director,
        total_episodes,
        rating,
        is_premium,
        genre_id
     )
     VALUES (
        :film_series_title,
        :category,
        :thumbnails,
        :background,
        :release_year,
        :age_rating,
        :description,
        :cast,
        :director,
        :total_episodes,
        :rating,
        :is_premium,
        :genre_id
     )`,
    {
      film_series_title,
      category,
      thumbnails: thumbnails ?? null,
      background: background ?? null,
      release_year: release_year ?? null,
      age_rating: age_rating ?? null,
      description: description ?? null,
      cast: cast ?? null,
      director: director ?? null,
      total_episodes: total_episodes ?? null,
      rating: rating ?? null,
      is_premium: is_premium ?? 0,
      genre_id: genre_id ?? null,
    }
  );

  return getFilmSeriesById(result.insertId);
}

/**
 * Update film_series berdasarkan ID (PATCH)
 */
export async function updateFilmSeries(id, data) {
  // kolom yang boleh di-update
  const allowedFields = [
    "film_series_title",
    "category",
    "thumbnails",
    "background",
    "release_year",
    "age_rating",
    "description",
    "cast",
    "director",
    "total_episodes",
    "rating",
    "is_premium",
    "genre_id",
  ];

  const fields = [];
  const params = { id };

  for (const [key, value] of Object.entries(data)) {
    if (!allowedFields.includes(key)) continue;
    fields.push(`${key} = :${key}`);
    params[key] = value;
  }

  // kalau tidak ada field yang di-update, langsung return data lama
  if (!fields.length) {
    return getFilmSeriesById(id);
  }

  await q(
    `UPDATE film_series
     SET ${fields.join(", ")}
     WHERE film_series_id = :id`,
    params
  );

  return getFilmSeriesById(id);
}

/**
 * Hapus film_series
 */
export async function deleteFilmSeries(id) {
  await q(
    `DELETE FROM film_series
     WHERE film_series_id = :id`,
    { id }
  );
}
