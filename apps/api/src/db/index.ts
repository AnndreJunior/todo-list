import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';

import { getEnv } from '../env.js';

const env = getEnv();

export const pool = new Pool({ connectionString: env.DATABASE_URL });
export const db = drizzle({ client: pool });

export async function closeDatabase(): Promise<void> {
  await pool.end();
}
