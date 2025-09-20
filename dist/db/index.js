import pg from 'pg';
import { drizzle } from 'drizzle-orm/node-postgres';
import config from '../config';
// Prefer DATABASE_URL if provided; otherwise compose of individual env vars
const connectionString = config.database.url || (() => {
    const host = config.database.host || 'localhost';
    const user = config.database.user || 'postgres';
    const password = config.database.password || '';
    const port = process.env.DB_PORT || '5432';
    const database = process.env.DB_NAME || 'postgres';
    // Note: if password is empty, the colon is still valid but may fail depending on pg_hba.conf
    return `postgresql://${user}:${password}@${host}:${port}/${database}`;
})();
const pool = new pg.Pool({ connectionString });
// Try a lightweight connectivity check without crashing the app if it fails
pool
    .query('SELECT 1')
    .then(() => {
    console.log('Database connected');
})
    .catch((err) => {
    console.error('Database connection check failed:', err?.message || err);
});
export const db = drizzle(pool);
