import { Publicacao } from "../models/PublicacaoModel.js";
import { Curtida } from "../models/CurtidaModel.js";

export const trocarCurtida = async (req, res) => {
    try {
        const publicacaoId = req.params.id;
        const userId = req.user.id;

        const publicacao = await Publicacao.findByPk(publicacaoId);

        if (!publicacao) {
            return res.status(404).json({ error: "Publicação não encontrada" });
        }

        const curtidaExistente = await Curtida.findOne({
            where: { userId, publicacaoId },
        });

        if (curtidaExistente) {
            await curtidaExistente.destroy();
            await publicacao.decrement("curtidas");
        } else {
            await Curtida.create({ userId, publicacaoId });
            await publicacao.increment("curtidas");
        }

        await publicacao.reload();

        res.status(200).json({ curtiu: !curtidaExistente, total: publicacao.curtidas });
    } catch (error) {
        res.status(500).json({ error: "Erro interno do Servidor" });
    }
};
