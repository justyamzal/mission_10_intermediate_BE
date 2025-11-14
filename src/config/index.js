//src/config/index.js
import dotenv from 'dotenv';
dotenv.config();

export const config = {
    port : process.env.PORT || 4000,
    db: {
        host: process.env.DB_HOST || '127.0.0.1',
        user: process.env.DB_USER || 'root',
        password: process.env.DB_PASS || '',
        database: process.env.DB_NAME || 'chilldb',
        port: process.env.DB_PORT || 3306,
    },
};

