import {listarPublicacoes, cadastrarPublicacoes, atualizarPublicacoes, deletarPublicacoes} from "../controllers/publicacoesControllers.js"
import { upload } from "../config/multer.js";
import { Router } from "express";

const app = Router()

app.get("/", listarPublicacoes)
app.post("/", cadastrarPublicacoes)
app.put("/")
app.delete("/")