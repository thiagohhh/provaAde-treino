import { Router } from "express";
import { upload } from "../config/multer.js";
import { trocarCurtida } from "../controllers/curtidasControllers.js";
import { autenticar, apenasFotografo } from "../middlewares/auth.js";
import {
    listarPublicacoes,
    cadastrarPublicacoes,
    atualizarPublicacoes,
    deletarPublicacoes,
} from "../controllers/publicacoesControllers.js";

const router = Router();

router.get("/", listarPublicacoes);
router.post("/", autenticar, apenasFotografo, upload.single("foto"), cadastrarPublicacoes);
router.put("/:id", autenticar, upload.single("foto"), atualizarPublicacoes);
router.delete("/:id", autenticar, deletarPublicacoes);
router.post("/:id/curtir", autenticar, trocarCurtida);

export default router; 