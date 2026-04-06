import "dotenv/config";
import sequelize from "../src/config/db.js";
import { initializeDatabase } from "../src/database/index.js";

const syncDatabase = async () => {
  try {
    await sequelize.authenticate();
    console.log("Database connected successfully");
    
    // Sync all models
    await initializeDatabase();
    console.log("Database synchronization completed successfully");
    
    process.exit(0);
  } catch (error) {
    console.error("Database synchronization failed:", error.message);
    process.exit(1);
  }
};

syncDatabase();
