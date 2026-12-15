import "dotenv/config";
import { defineConfig } from "drizzle-kit";

const url = process.env.NEON_DATABASE_URL_DIRECT ?? process.env.NEON_DATABASE_URL;
if (!url) throw new Error("Set NEON_DATABASE_URL_DIRECT or NEON_DATABASE_URL before running migrations.");
export default defineConfig({ schema:"./lib/db/schema.ts",out:"./lib/db/migrations",dialect:"postgresql",dbCredentials:{url},strict:true,verbose:true });
