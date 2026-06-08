import 'dotenv/config';
import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from "pg";

// create a connection pool to the PostgreSQL database 
export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: true, // must change according to your database configuration
  },
});

// function to test if database connection is successful
export const testDBConnection = async () => {
  try {
    await pool.query('SELECT 1'); 
    return true;
  } catch (error) {
    console.error('Database connection failed:', error);
    return false;
  }
}

// used by Drizzle ORM
const db = drizzle(process.env.DATABASE_URL!);