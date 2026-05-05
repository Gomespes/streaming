import Plano from "../models/Plano.js";

async function listar(req, res) {
    const dados = await Plano.findAll();

    return res.json(dados);
}

async function selecionar(req, res) {
    const id = req.params.id;
    return res.json(await Plano.findByPk(id));
}

async function inserir(req, res) {
    return res.json(await Plano.create(req.body));
}

async function alterar(req, res) {
    const id = req.params.id;
    return res.json(await Plano.update(req.body, {
        where: { idplano: id }
    }));
}

async function excluir(req, res) {
    const id = req.params.id;
    return res.json(await Plano.destroy({
        where: { idplano: id }
    }));
}

export default { listar, selecionar, inserir, alterar, excluir };