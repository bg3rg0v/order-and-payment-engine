import "../env";
import { pool } from "./db";

(async () => {
  try {
    const result = await pool.query("SELECT NOW()");
    console.log("Connected to PostgreSQL!");
    console.log(result.rows);
  } catch (error) {
    console.error("Database connection failed:", error);
  } finally {
    await pool.end();
  }
})();
