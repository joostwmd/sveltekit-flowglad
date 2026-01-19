import { defineConfig } from 'drizzle-kit';
import { PRIVATE_DATABASE_URL } from '$env/static/private';

export default defineConfig({
    out: './drizzle',
    schema: './src/lib/server/clients/db/schema.ts',
    dialect: 'postgresql',
    dbCredentials: {
        url: "postgresql://neondb_owner:npg_dfhOXD2eAap1@ep-flat-mouse-ag8r1036-pooler.c-2.eu-central-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require",
    },
});
