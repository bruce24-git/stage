import sequelize from "../../config/db.js";
import user from "../models/user.js"; 

export const createUserTable=async()=>{
    await sequelize.authenticate();
    await User.sync({ alter: true, logging:false});
    console.log("user table created successfull")
}