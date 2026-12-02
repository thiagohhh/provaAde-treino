import { DataTypes } from "sequelize";
import { conn } from "../config/conn.js";

export const User = conn.define(
  "User",
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    nome: {
      type: DataTypes.STRING(100),
      allowNull: false,
      validate: { notEmpty: true },
    },
    email: {
      type: DataTypes.STRING(150),
      allowNull: false,
      unique: true,
      validate: { isEmail: true },
    },
    senha: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    tipo: {
      type: DataTypes.ENUM("fotografo", "comum"),
      allowNull: false,
      defaultValue: "comum",
    },
    foto: {
      type: DataTypes.STRING(500),
      allowNull: false,
    },
  },
  { tableName: "usuarios", underscored: true }
);