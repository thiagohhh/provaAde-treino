import { DataTypes } from "sequelize";
import { conn } from "../config/conn.js";

export const Curtida = conn.define(
  "Curtida",
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  },
  {
    tableName: "curtidas",
    underscored: true,
    indexes: [
      {
        unique: true,
        name: "uq_curtida_usuario_publicacao",
        fields: ["user_id", "publicacao_id"],
      },
    ],
  },
);

