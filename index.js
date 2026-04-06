import express from "express";
import "dotenv/config";
import sequelize from "./src/config/db.js";
import { initializeDatabase } from "./src/database/index.js";
import routes from "./src/routes/index.js";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use(routes);

app.get("/", (_req, res) => {
  res.json({ message: "Server is running" });
});

app.use((req, res) => {
  res.status(404).json({ message: "Route not found." });
});

const startServer = async () => {
  try {
    await sequelize.authenticate();
    console.log("Database connected successfully");
    
    // Initialize database models
    await initializeDatabase();
    
    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error.message);
    process.exit(1);
  }
};

startServer();
