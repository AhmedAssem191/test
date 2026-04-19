import { sequelize } from "../connection.js";
import { DataTypes } from "sequelize";

export const UserModel = sequelize.define(
  "User",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    firstName: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        len: {
          args: [2,20],
          msg: "first name must be contain between 2 and 20 character",
        },
      },
      // get(){
      //   return this.getDataValue("firstName")+ " test" ;
      // },
    },
    lastName: {
      type: DataTypes.STRING,
      allowNull: false,
        validate: {
        len: {
          args: [2,20],
          msg: "last name must be contain between 2 and 20 character",
        },
      },
    },
    email: {
      type: DataTypes.STRING,
      unique: true,
      allowNull: false,
    },
    password: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    gender: {
      type: DataTypes.ENUM,
      values: ["male", "female"],
    },
    DOB: DataTypes.DATEONLY,
    confirmEmail: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
  },
  {
    timestamps: false, // this option make createdat and updated at
    freezeTableName: true,
    paranoid:true
  },
);
