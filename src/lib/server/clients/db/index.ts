import { drizzle } from 'drizzle-orm/neon-http';
import { env } from '$env/dynamic/private';
import * as schema from './schema';

export const db = drizzle(env.PRIVATE_DATABASE_URL, { schema });

