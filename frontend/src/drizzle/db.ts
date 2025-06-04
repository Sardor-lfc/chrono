import { env } from "@/data/env/server";
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "./schema";

// Create PostgreSQL client using connection string directly
const pool = new Pool({
  connectionString: `postgresql://${env.DB_USER}:${env.DB_PASSWORD}@${env.DB_HOST}/${env.DB_NAME}`,
  ssl: {
    // This allows connecting to databases with self-signed certificates
    // Only use this in development or if you trust the connection
    rejectUnauthorized: false
  }
});

// Log connection status
pool.on('connect', () => {
  console.log('Database connected successfully');
});

pool.on('error', (err) => {
  console.error('Database connection error:', err);
});

// Initialize Drizzle with the client
export const db = drizzle(pool, { schema });
