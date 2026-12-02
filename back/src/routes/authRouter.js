import { Router } from "express";
import { upload } from "../config/multer.js";
import { cadastrarUsuario, loginUsuario } from "../controllers/authControllers.js";

const router = Router();

router.post("/cadastro", upload.single("foto"), cadastrarUsuario);
router.post("/login", loginUsuario);

export default router;