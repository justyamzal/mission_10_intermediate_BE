import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

async function seed() {
  const db = await mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT || 3306,
    namedPlaceholders: true,
  });

  console.log("Connected. Seeding data...");

  // 1) GENRES
  console.log("Seeding: genres");

  await db.query(`
    INSERT INTO genres (genre_name)
    VALUES 
      ('Action'),
      ('Drama'),
      ('Sci-Fi'),
      ('Comedy'),
      ('Thriller')
    ON DUPLICATE KEY UPDATE genre_name = genre_name;
  `);

  // 2) USERS
  console.log("Seeding: users");

  await db.query(`
    INSERT INTO users (user_name, user_email, user_password, profile_picture, status_subs, device_type, personal_rating)
    VALUES
      ('John Doe', 'john@example.com', '12345', NULL, 'FREE', 'Android', 4.5),
      ('Jane Smith', 'jane@example.com', 'password', NULL, 'PREMIUM', 'iOS', 4.8),
      ('Admin', 'admin@example.com', 'admin123', NULL, 'PREMIUM', 'Web', 5.0)
  `);

  // 3) FILM SERIES
  console.log("Seeding: film_series");

  await db.query(`
    INSERT INTO film_series (
      genre_id, film_series_title, category, thumbnails, background, release_year,
      age_rating, description, cast, director, total_episodes, rating, is_premium
    )
    VALUES
      (3, 'Dark', 'series', '/thumb/dark.jpg', '/bg/dark.jpg', 2017, '16+', 
       'A German sci-fi thriller involving time travel.', 
       'Louis Hofmann, Lisa Vicari', 'Baran bo Odar', 26, 8.8, 1),

      (1, 'John Wick', 'film', '/thumb/johnwick.jpg', '/bg/johnwick.jpg', 2014, '18+', 
       'A retired hitman goes on a revenge mission.', 
       'Keanu Reeves', 'Chad Stahelski', NULL, 7.9, 1),

      (2, 'The Pursuit of Happyness', 'film', '/thumb/poh.jpg', '/bg/poh.jpg', 2006, '13+', 
       'A struggling salesman takes custody of his son.', 
       'Will Smith', 'Gabriele Muccino', NULL, 8.0, 0)
  `);

  // 4) EPISODE MOVIE
  console.log("Seeding: episode_movie");

  await db.query(`
    INSERT INTO episode_movie (
      series_film_id, eps_title, eps_description, duration, eps_number, eps_thumbnails
    )
    VALUES
      (1, 'Secrets', 'The mystery begins.', 52, 1, '/eps/dark-1.jpg'),
      (1, 'Lies', 'New connections unravel.', 51, 2, '/eps/dark-2.jpg'),
      (1, 'Past and Present', 'Truths come out.', 48, 3, '/eps/dark-3.jpg')
  `);

  // 5) PAKET
  console.log("Seeding: paket");

  await db.query(`
    INSERT INTO paket (paket_price, paket_features)
    VALUES
      (49000, 'HD, 1 Device'),
      (99000, 'Full HD, 2 Devices'),
      (149000, '4K, 4 Devices')
  `);

  // 6) PEMBAYARAN
  console.log("Seeding: pembayaran");

  await db.query(`
    INSERT INTO pembayaran (payment_method, payment_date, admin_fee, discount, total_price)
    VALUES
      ('gopay', NOW(), 2000, 0, 51000),
      ('dana', NOW(), 2000, 5000, 94000)
  `);

  // 7) ORDERS
  console.log("Seeding: orders");

  await db.query(`
    INSERT INTO orders (user_id, paket_id, payment_id, order_status, expired_date)
    VALUES
      (1, 1, 1, 'SUCCESS', '2025-12-31'),
      (2, 3, 2, 'PROCESSING', '2025-06-30')
  `);

  // 8) DAFTAR SAYA
  console.log("Seeding: daftar_saya");

  await db.query(`
    INSERT INTO daftar_saya (user_id, film_series_id)
    VALUES
      (1, 1),
      (1, 2),
      (2, 1)
  `);

  console.log("\n🎉 SEEDING COMPLETE!");
  await db.end();
}

seed().catch((err) => {
  console.error("❌ Seeding error:", err);
  process.exit(1);
});
