import { Publicacao } from "../models/PublicacaoModel.js";


export const listarPublicacoes = async (req, res) => {
    try {

        const publicacoes = await Publicacao.findAll()

        res.status(200).json(publicacoes)

    } catch (error) {
        res.status(500).json({ error: "Erro interno do Servidor" })
    }
}
export const cadastrarPublicacoes = async (req, res) => {
    try {

        const { titulo, local } = req.body
        const url = req.file?.filename;


        if (!titulo || !local) {
            return res.status(400).json({ error: "Título e local são obrigatórios" });
        }

        if (!url) {
            return res.status(400).json({ error: "Envie uma foto no campo 'foto'" });
        }

        await Publicacao.create({
            titulo,
            local,
            url,
            userId: req.user.id
        })

        res.status(201).json({ message: "Publicação cadastrado com sucesso!" })

    } catch (error) {
        res.status(500).json({ error: "Erro interno do Servidor" })
    }
}
export const atualizarPublicacoes = async (req, res) => {
    try {
        const { id } = req.params;
        const { titulo, local } = req.body;
        const url = req.file?.filename;

        const publicacao = await Publicacao.findByPk(id);

        if (!publicacao) {
            return res.status(404).json({ error: "Publicação não encontrada" });
        }

        if (publicacao.userId !== req.user.id) {
            return res.status(403).json({ error: "Você só pode editar as suas publicações" });
        }

        const dadosNovos = { titulo, local };
        if (url) dadosNovos.url = url;

        await publicacao.update(dadosNovos);

        res.status(200).json({ message: "Publicação atualizada com sucesso!" });

    } catch (error) {
        res.status(500).json({ error: "Erro interno do Servidor" });
    }
}
export const deletarPublicacoes = async (req, res) => {
    try {

        const { id } = req.params;

        const publicacao = await Publicacao.findByPk(id);

        if (!publicacao) {
            return res.status(404).json({ error: "Publicação não encontrada" });
        }

        if (publicacao.userId !== req.user.id) {
            return res.status(403).json({ error: "Você só pode excluir as suas publicações" });
        }

        await publicacao.destroy();

        res.status(204).send()

    } catch (error) {
        res.status(500).json({ error: "Erro interno do Servidor" })
    }
}
