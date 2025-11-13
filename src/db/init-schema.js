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

  console.log("Connected to MySQL, creating tables...");

  // 1) USERS
  await connection.execute(`
    CREATE TABLE IF NOT EXISTS users (
      user_id INT AUTO_INCREMENT PRIMARY KEY,
      user_name VARCHAR(80) NOT NULL,
      user_email VARCHAR(120) UNIQUE,
      user_password VARCHAR(255),
      profile_picture TEXT,
      status_subs VARCHAR(20) DEFAULT 'FREE',
      device_type VARCHAR(40),
      personal_rating DECIMAL(3,2),
      role VARCHAR(20) DEFAULT 'USER',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    );
  `);

  // 2) GENRES
  await connection.execute(`
    CREATE TABLE IF NOT EXISTS genres (
      genre_id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(80) UNIQUE NOT NULL
    );
  `);

  // 3) FILM_SERIES
  await connection.execute(`
    CREATE TABLE IF NOT EXISTS film_series (
      film_series_id INT AUTO_INCREMENT PRIMARY KEY,
      genre_id INT,
      film_series_title VARCHAR(200) NOT NULL,
      category ENUM('film','series') NOT NULL,
      thumbnails TEXT,
      background TEXT,
      release_year INT,
      age_rating VARCHAR(10),
      FOREIGN KEY (genre_id) REFERENCES genres(genre_id) ON DELETE SET NULL
    );
  `);

  // 4) MY_LIST
  await connection.execute(`
    CREATE TABLE IF NOT EXISTS my_list (
      list_id INT AUTO_INCREMENT PRIMARY KEY,
      user_id INT NOT NULL,
      film_series_id INT NOT NULL,
      UNIQUE KEY uniq_user_list (user_id, film_series_id),
      FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
      FOREIGN KEY (film_series_id) REFERENCES film_series(film_series_id) ON DELETE CASCADE
    );
  `);

  // 5) PAKET
  await connection.execute(`
    CREATE TABLE IF NOT EXISTS paket (
      paket_id INT AUTO_INCREMENT PRIMARY KEY,
      paket_price DECIMAL(12,2) NOT NULL,
      paket_features JSON
    );
  `);

  // 6) PAYMENT
  await connection.execute(`
    CREATE TABLE IF NOT EXISTS payment (
      payment_id INT AUTO_INCREMENT PRIMARY KEY,
      provider VARCHAR(40),
      status VARCHAR(20),
      raw_payload JSON
    );
  `);

  // 7) ORDERS
  await connection.execute(`
    CREATE TABLE IF NOT EXISTS orders (
      order_id INT AUTO_INCREMENT PRIMARY KEY,
      user_id INT NOT NULL,
      paket_id INT NOT NULL,
      payment_id INT,
      order_status VARCHAR(20) DEFAULT 'PENDING',
      expired_date DATETIME,
      FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
      FOREIGN KEY (paket_id) REFERENCES paket(paket_id),
      FOREIGN KEY (payment_id) REFERENCES payment(payment_id)
    );
  `);

  console.log("All tables created ✅");
  await connection.end();
}

main().catch((err) => {
  console.error("Error creating tables:", err);
  process.exit(1);
});
