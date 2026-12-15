import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema";

const url = process.env.NEON_DATABASE_URL;
export const db = url ? drizzle(neon(url), { schema }) : null;
export { schema };
