import { sequelize } from "../connection.js";
import { DataTypes } from "sequelize";
import { UserModel } from "./user.model.js";

export const blogModel = sequelize.define(
  "Blog",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: true,
        notNull: true,
        len: {
          args: [2, 80],
          msg: "title must be between 2 and 80 character",
        },
      },
    },
    content: {
      type: DataTypes.TEXT,
      allowNull: false,
      validate: {
        notEmpty: true,
        notNull: true,
        len: {
          args: [2, 50000],
          msg: "content must be between 2 and 80 character",
        },
      },
    },
  },
  { timestamps: true },
);
UserModel.hasMany(blogModel);
blogModel.belongsTo(UserModel);
