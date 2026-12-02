import express from "express";
import cors from "cors";
import path from "node:path";
import { fileURLToPath } from "node:url";
import authRoutes from "./routes/authRoutes.js";
import publicacoesRoutes from "./routes/publicacoesRoutes.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const app = express()

app.use(cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "PATCH", "PUT", "DELETE"],
    credentials: true,
}))

app.use(express.json())
app.use("/public", express.static(path.join(__dirname, "..", "public")));
app.use("/api/auth", authRoutes);
app.use("/api/publicacoes", publicacoesRoutes);


app.use((req, res) => {
    return res.status(404).json({ message: "Rota não encontrada!" })
})

export default app