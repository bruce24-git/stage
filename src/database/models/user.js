import { DataTypes, Model } from "sequelize";
import sequelize from "../../config/db.js";

class User extends Model {}

User.init({
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        allowNull: false,
        primaryKey: true
    },
    fulname: {
        type: DataTypes.STRING,
        allowNull: true,
        unique: true
    },
    email: {
        type: DataTypes.STRING,
        allowNull: true,
        unique: true
    },
    phonenumber: {
        type: DataTypes.STRING,
        allowNull: true
    },
    createdAt: {
        type: DataTypes.DATE,
        allowNull: false
    },
    updateAt:{
        type:DataTypes.DATE,
        allowNull:false
    }
}, {
    sequelize,
    modelName: 'user',
    tableName: 'users',
    timestamps: true
});

export default User;