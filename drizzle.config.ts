import "@/utils/loadEnv"
import { defineConfig } from 'drizzle-kit';

if (!process.env.DATABASE_URL) throw new Error("There's no DATABASE_URL in .env")

export default defineConfig({
  schema: './database/schema.ts',
  out: './database/migrations',
  dialect: 'postgresql',
  dbCredentials: {
    url: process.env.DATABASE_URL,
  },
});
