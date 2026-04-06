import sequelize from "../config/db";
import "../database/index.js"
import { createUserTable } from "../database/migrations/user.js";

const syncDatabase=async()=>{
    try{
    console.log("starting database");
    await sequelize.authenticate();
    console.log("database connection established successfully");
    await createUserTable();
    await sequelize.sync({alter:true, Llogging:false});
    console.log("database is sycned successsfully")
    process.exit(o);
    } catch(error) {
        console.error("Database synced failed, error");
    process.exit(1);
    }
}
syncDatabase();