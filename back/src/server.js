import app from "./app.js";
import { conn } from "./config/conn.js";
import "./models/indexModel.js";

const PORT = 5555;

const iniciarServer = async () => {
  try {
    await conn.sync();

    app.listen(PORT, () => {
      console.log(`Servidor iniciado em http://localhost:${PORT}`);
    });
  } catch (error) {
    console.log("Erro ao iniciar servidor: ", error.message);
  }
};

await iniciarServer();
