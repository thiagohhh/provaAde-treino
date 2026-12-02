import jwt from "jsonwebtoken";
export const SEGREDO = "SENHASUPERSEGURA";

export const autenticar = (req, res, next) => {
    const cabecalho = req.headers.authorization;

    if (!cabecalho) {
        return res.status(401).json({ message: "Token não enviado" });
    }

    try {
        const token = cabecalho.split(" ")[1];
        req.user = jwt.verify(token, SEGREDO);
        next();
    } catch (error) {
        res.status(401).json({ message: "Token inválido ou expirado" });
    }
};


export const apenasFotografo = (req, res, next) => {
    if (req.user.tipo !== "fotografo") {
        return res.status(403).json({ message: "Apenas fotógrafos podem fazer isso" });
    }
    next();
};