import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import dotenv from "dotenv";
import pg from "pg";

const packageRoot = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
dotenv.config({ path: path.join(packageRoot, ".env.local") });
dotenv.config({ path: path.join(packageRoot, ".env") });

const migrationsDir = path.join(packageRoot, "supabase", "migrations");

if (!process.env.DATABASE_URL?.trim()) {
  console.error("Set DATABASE_URL in frontend/.env.local (Supabase → Database → Connection string).");
  process.exit(1);
}

const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
  ssl:
    process.env.DATABASE_URL.includes("supabase.com") ||
    process.env.DATABASE_URL.includes("supabase.co") ||
    process.env.DATABASE_SSL === "true"
      ? { rejectUnauthorized: false }
      : undefined,
});

try {
  const files = fs
    .readdirSync(migrationsDir)
    .filter((f) => f.endsWith(".sql"))
    .sort();
  for (const file of files) {
    const sqlPath = path.join(migrationsDir, file);
    const sql = fs.readFileSync(sqlPath, "utf8");
    await pool.query(sql);
    console.log("Applied:", sqlPath);
  }
} catch (e) {
  console.error(e);
  process.exit(1);
} finally {
  await pool.end();
}
