import sequelize from "../config/db.js";
import db from "./models/index.js";

// Initialize all models
const initializeDatabase = async () => {
    try {
        await sequelize.sync({ alter: false });
        console.log("All models were synchronized successfully.");
    } catch (error) {
        console.error("Error synchronizing models:", error);
        throw error;
    }
};

export { sequelize, initializeDatabase, db };
export default sequelize;