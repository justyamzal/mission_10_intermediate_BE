// src/db/connection.js

import mysql from 'mysql2/promise';
import { config } from '../config/index.js';

export const db = mysql.createPool({
    host: config.db.host,
    user: config.db.user,
    password: config.db.password,
    database: config.db.database,
    port: config.db.port,
    waitForConnections: true,
    connectionLimit: 10,
    namedPlaceholders: true,
});

export async function q(sql, params = {}) {
    const [rows] = await pool.execute(sql, params);
    return rows;
}