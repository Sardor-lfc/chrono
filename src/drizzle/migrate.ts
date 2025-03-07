import { drizzle } from "drizzle-orm/node-postgres";
import { migrate } from "drizzle-orm/node-postgres/migrator";
import { Pool } from "pg";
import { env } from "@/data/env/server";

// For running migrations
async function runMigrations() {
  console.log("Starting database migration...");
  console.log("Using connection string:", env.DATABASE_URL.replace(/:[^:@]+@/, ':***@')); // Log redacted connection string
  
  const pool = new Pool({
    connectionString: env.DATABASE_URL,
    ssl: {
      rejectUnauthorized: false
    }
  });

  pool.on('error', (err) => {
    console.error('Pool error during migration:', err);
  });
  
  try {
    console.log("Connected to database, running migrations...");
    const db = drizzle(pool);
    
    // Run migrations using Drizzle's migrate function
    await migrate(db, { migrationsFolder: "drizzle/migrations" });
    console.log("Migrations completed successfully");
  } catch (error) {
    console.error("Migration failed:", error);
    throw error;
  } finally {
    await pool.end();
    console.log("Migration process completed");
  }
}

runMigrations().catch(console.error); 