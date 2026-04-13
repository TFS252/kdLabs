import fs from "fs";
import path from "path";
import pool from "./db.js";

export const runMigrations = async () => {
  const dir = path.join(process.cwd(), "migrations");
  const files = fs.readdirSync(dir).sort();

  await pool.query(`
    CREATE TABLE IF NOT EXISTS migrations (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(255),
      run_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);

  for (const file of files) {
    const [rows] = await pool.query("SELECT * FROM migrations WHERE name=?", [
      file,
    ]);

    if (rows.length === 0) {
      const sql = fs.readFileSync(path.join(dir, file), "utf-8");

      console.log("Running:", file);
      await pool.query(sql);

      await pool.query("INSERT INTO migrations (name) VALUES (?)", [file]);

      console.log("Done:", file);
    }
  }
};
