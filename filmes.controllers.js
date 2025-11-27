const db = require('../data/connection');

const cadastrarfilme = async (req, res) => {
    const { id_filme, titulo, genero, duracao, classificação, sinopse, em_cartaz } = req.body;
    const novofilme = await db.query('INSERT INTO filme VALUES (DEFAULT, ?, ?, ?, ?, ?, ?)', [id_filme, titulo, genero, duracao, classificação, sinopse, em_cartaz]);
    const filme = {
        id_filme: novofilme[0].insertId,
        titulo: titulo,
        genero: genero,
        duracao: duracao,
        classificação: classificação,
        sinopse: sinopse,
        em_cartaz: em_cartaz
    };
    res.status(201).json(filme).end();
}


const listarfilme = async (req, res) => {
    try {
        const resultado = await db.query("SELECT * FROM filme");
        res.status(200).json(resultado[0]).end();
    } catch (error) {
        res.status(500).json(error).end();
    }
};

const atualizarfilme = async (req, res) => {
    const { id_filme, titulo, genero, duracao, classificação, sinopse, em_cartaz} = req.body;

    try {

        const resultado = await db.query("UPDATE filme SET titulo = ?, genero = ?, duracao = ?, classificação = ?, sinopse = ?, em_cartaz = ? WHERE id_filme = ?", [titulo, genero, duracao, classificação, sinopse, em_cartaz, id_filme]);

        const novofilme = {
            id_filme: resultado[0].insertdId,
            titulo: titulo,
            genero: genero,
            duracao: duracao,
            classificação: classificação,
            sinopse: sinopse,
            em_cartaz: em_cartaz
        };

        res.status(201).json(novofilme).end();
    } catch (error) {
        res.status(500).json(error).end();
    }
};

const excluirfilme = async (req, res) => {
    const { id } = req.params;
    try {
         await db.query("DELETE FROM filme WHERE id_filme = ?", [id]);
        res.status(200).json({ msg: "filme sumido com sucesso" }).end();
    } catch (error) {
        res.status(500).json(error).end();
    }
};

const filmessalaespecifica = async (req, res) => {
    try {
        const resultado = await db.query(`SELECT sala.nome_sala, filme.titulo FROM sessao INNER JOIN sala ON sessao.id_sala = sala.id_sala INNER JOIN filme ON sessao.id_filme = filme.id_filme`);
        res.status(200).json(resultado[0]).end();
    } catch (error) {
        res.status(500).json(error).end();
    }

};
module.exports = {
    cadastrarfilme,
    listarfilme,
    atualizarfilme,
    excluirfilme,
    filmessalaespecifica
};
