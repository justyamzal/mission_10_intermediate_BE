import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

async function main() {
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST || "127.0.0.1",
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASS || "",
    database: process.env.DB_NAME || "chilldb",
    port: process.env.DB_PORT || 3306,
    namedPlaceholders: true,
  });

  console.log("Connected to MySQL, creating tables based on ERD...");

  // 1) GENRES (Genre)
  await connection.execute(`
    CREATE TABLE IF NOT EXISTS genres (
      genre_id    INT AUTO_INCREMENT PRIMARY KEY,
      genre_name  VARCHAR(50) NOT NULL
    ) ENGINE=InnoDB;
  `);

  // 2) USERS (User)
  await connection.execute(`
    CREATE TABLE IF NOT EXISTS users (
      user_id         INT AUTO_INCREMENT PRIMARY KEY,
      user_name       VARCHAR(100) NOT NULL,
      user_email      VARCHAR(100) UNIQUE,
      user_password   VARCHAR(255),
      profile_picture VARCHAR(255),
      status_subs     VARCHAR(50),
      device_type     VARCHAR(50),
      personal_rating DECIMAL(3,1)
    ) ENGINE=InnoDB;
  `);

  // 3) PAKET (Paket)
  await connection.execute(`
    CREATE TABLE IF NOT EXISTS paket (
      paket_id       INT AUTO_INCREMENT PRIMARY KEY,
      paket_price    DECIMAL(10,2) NOT NULL,
      paket_features TEXT
    ) ENGINE=InnoDB;
  `);

  // 4) PEMBAYARAN (Pembayaran)
  await connection.execute(`
    CREATE TABLE IF NOT EXISTS pembayaran (
      payment_id     INT AUTO_INCREMENT PRIMARY KEY,
      payment_method VARCHAR(50),
      payment_date   DATETIME,
      admin_fee      DECIMAL(10,2),
      discount       DECIMAL(10,2),
      total_price    DECIMAL(10,2)
    ) ENGINE=InnoDB;
  `);

  // 5) FILM_SERIES (Film_Series)
  await connection.execute(`
    CREATE TABLE IF NOT EXISTS film_series (
      film_series_id   INT AUTO_INCREMENT PRIMARY KEY,
      genre_id         INT,
      film_series_title VARCHAR(255) NOT NULL,
      category         VARCHAR(20),
      thumbnails       VARCHAR(255),
      background       VARCHAR(255),
      release_year     INT,
      age_rating       VARCHAR(10),
      description      TEXT,
      cast             TEXT,
      director         VARCHAR(100),
      total_episodes   INT,
      rating           DECIMAL(3,1),
      is_premium       BOOLEAN,
      CONSTRAINT fk_film_series_genre
        FOREIGN KEY (genre_id) REFERENCES genres(genre_id)
        ON DELETE SET NULL
        ON UPDATE CASCADE
    ) ENGINE=InnoDB;
  `);

  // 6) EPISODE_MOVIE (Episode_Movie)
  await connection.execute(`
    CREATE TABLE IF NOT EXISTS episode_movie (
      eps_movie_id    INT AUTO_INCREMENT PRIMARY KEY,
      series_film_id  INT NOT NULL,
      eps_title       VARCHAR(255) NOT NULL,
      eps_description TEXT,
      duration        INT,
      eps_number      INT,
      eps_thumbnails  VARCHAR(255),
      CONSTRAINT fk_episode_movie_series
        FOREIGN KEY (series_film_id) REFERENCES film_series(film_series_id)
        ON DELETE CASCADE
        ON UPDATE CASCADE
    ) ENGINE=InnoDB;
  `);

  // 7) DAFTAR_SAYA (Daftar_Saya)
  await connection.execute(`
    CREATE TABLE IF NOT EXISTS daftar_saya (
      list_id        INT AUTO_INCREMENT PRIMARY KEY,
      user_id        INT NOT NULL,
      film_series_id INT NOT NULL,
      CONSTRAINT uq_daftar_saya_user_film UNIQUE (user_id, film_series_id),
      CONSTRAINT fk_daftar_saya_user
        FOREIGN KEY (user_id) REFERENCES users(user_id)
        ON DELETE CASCADE
        ON UPDATE CASCADE,
      CONSTRAINT fk_daftar_saya_film
        FOREIGN KEY (film_series_id) REFERENCES film_series(film_series_id)
        ON DELETE CASCADE
        ON UPDATE CASCADE
    ) ENGINE=InnoDB;
  `);

  // 8) ORDERS (Order di ERD)
  await connection.execute(`
    CREATE TABLE IF NOT EXISTS orders (
      order_id     INT AUTO_INCREMENT PRIMARY KEY,
      user_id      INT NOT NULL,
      paket_id     INT NOT NULL,
      payment_id   INT,
      order_status VARCHAR(20),
      expired_date DATE,
      CONSTRAINT fk_orders_user
        FOREIGN KEY (user_id) REFERENCES users(user_id)
        ON DELETE CASCADE
        ON UPDATE CASCADE,
      CONSTRAINT fk_orders_paket
        FOREIGN KEY (paket_id) REFERENCES paket(paket_id)
        ON DELETE RESTRICT
        ON UPDATE CASCADE,
      CONSTRAINT fk_orders_payment
        FOREIGN KEY (payment_id) REFERENCES pembayaran(payment_id)
        ON DELETE SET NULL
        ON UPDATE CASCADE
    ) ENGINE=InnoDB;
  `);

  console.log("✅ All tables created based on ERD.");
  await connection.end();
}

main().catch((err) => {
  console.error("❌ Error creating tables:", err);
  process.exit(1);
});
