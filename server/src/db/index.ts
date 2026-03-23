import { drizzle } from 'drizzle-orm/node-postgres';
import pg from 'pg';
import * as schema from './schema.js';
import 'dotenv/config';

const connectionString = process.env.DATABASE_URL;

if (!connectionString || connectionString.includes('username:password')) {
  console.warn('DATABASE_URL not configured. API endpoints will return errors.');
}

const pool = new pg.Pool({
  connectionString: connectionString || 'postgresql://localhost:5432/hasar_academy',
  ssl: connectionString?.includes('neon') ? { rejectUnauthorized: false } : false,
  connectionTimeoutMillis: 5000,
});

export const db = drizzle(pool, { schema });

export { schema };
