import bcrypt from "bcryptjs";
import { User } from "../models/UserModel.js";
import jwt from "jsonwebtoken";
import { SEGREDO } from "../middlewares/auth.js";

export const cadastrarUsuario = async (req, res) => {
    try {
        const { nome, email, senha, tipo } = req.body;
        const foto = req.file?.filename;

        const usuarioExistente = await User.findOne({ where: { email } });

        if (!nome || !email || !senha) {
            return res
                .status(400)
                .json({ message: "Nome, email e senha são obrigatórios" });
        }

        if (nome.trim().length < 2) {
            return res
                .status(400)
                .json({ message: "O nome deve ter no mínimo 2 caracteres." });
        }

        if (senha.length < 6) {
            return res
                .status(400)
                .json({ message: "A senha deve ter no mínimo 6 caracteres." });
        }

        if (!foto) {
            return res
                .status(400)
                .json({ message: "Envie uma foto no campo 'foto'" });
        }

        if (tipo && !["fotografo", "comum"].includes(tipo)) {
            return res
                .status(400)
                .json({ message: "Tipo deve ser 'fotografo' ou 'comum'" });
        }

        if (usuarioExistente) {
            return res
                .status(409)
                .json({ message: "Já existe um usuário com esse e-mail" });
        }

        const saltRounds = 10;
        const senhaCriptografada = await bcrypt.hash(senha, saltRounds);

        await User.create({
            nome,
            email,
            senha: senhaCriptografada,
            foto,
        });

        res.status(201).json({ message: "Usuario cadastrado com sucesso!" });
    } catch (error) {
        res.status(500).json({ error: "Erro interno do Servidor" });
    }
};

export const loginUsuario = async (req, res) => {
    try {
        const { email, senha } = req.body;

        if (!email || !senha) {
            return res.status(400).json({ message: "Email e senha são obrigatórios" });
        }

        const usuario = await User.findOne({ where: { email } });

        const senhaCorreta = usuario && (await bcrypt.compare(senha, usuario.senha));

        if (!senhaCorreta) {
            return res.status(401).json({ message: "Email ou senha incorretos" });
        }

        const token = jwt.sign(
            { id: usuario.id, tipo: usuario.tipo },
            SEGREDO,
            { expiresIn: "1h" }
        );

        return res.status(200).json({ token });
    } catch (error) {
        res.status(500).json({ error: "Erro interno do Servidor" });
    }
};
