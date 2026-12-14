import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

type Db = ReturnType<typeof drizzle>;

const globalForDb = globalThis as typeof globalThis & {
  __popovLiveDb?: { pool: Pool; db: Db };
};

/**
 * Creates the pool lazily so that importing this module (for example while
 * Next.js collects page data during `next build`) does not require
 * DATABASE_URL to be present. The error is only thrown when the database is
 * actually used at request time.
 */
function createClient() {
  const databaseUrl = process.env.DATABASE_URL;

  if (!databaseUrl) {
    throw new Error("DATABASE_URL is required");
  }

  const pool = new Pool({ connectionString: databaseUrl });

  return { pool, db: drizzle(pool) };
}

function getClient() {
  // Reuse the pool across hot reloads in dev and across invocations in prod.
  globalForDb.__popovLiveDb ??= createClient();
  return globalForDb.__popovLiveDb;
}

export function getDb() {
  return getClient().db;
}

export function getPool() {
  return getClient().pool;
}
