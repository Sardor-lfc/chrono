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
    
    // Create tables directly from schema
    const sql = `
    -- Create enums
    DO $$ BEGIN
      CREATE TYPE user_roles AS ENUM ('admin', 'user');
    EXCEPTION
      WHEN duplicate_object THEN null;
    END $$;
    
    DO $$ BEGIN
      CREATE TYPE oauth_provides AS ENUM ('discord', 'github');
    EXCEPTION
      WHEN duplicate_object THEN null;
    END $$;
    
    -- Create users table
    CREATE TABLE IF NOT EXISTS users (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password TEXT,
      salt TEXT,
      role user_roles NOT NULL DEFAULT 'user',
      "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
      "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
    );
    
    -- Create oauth accounts table
    CREATE TABLE IF NOT EXISTS user_oauth_accounts (
      "userId" UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      provider oauth_provides NOT NULL,
      "providerAccountId" TEXT NOT NULL,
      "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
      "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
      PRIMARY KEY ("providerAccountId", provider)
    );
    `;
    
    await pool.query(sql);
    console.log("Tables created successfully");
  } catch (error) {
    console.error("Migration failed:", error);
    throw error;
  } finally {
    await pool.end();
    console.log("Migration process completed");
  }
}

runMigrations().catch(console.error); 