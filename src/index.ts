import "../env";
import { db } from "./db";

(async () => {
  try {
    const result = await db.execute("SELECT NOW()");
    console.log("Connected to PostgreSQL!");
    console.log(result);
  } catch (error) {
    console.error("Database connection failed:", error);
    process.exitCode = 1;
  } finally {
    await db.$client.end();
  }
})();
