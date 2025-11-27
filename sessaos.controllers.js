const db = require('../data/connection');

const cadastrarsessao = async (req, res) => {
    const { data_sessão, hora_sessão, preco_ingresso, id_filme, id_sala } = req.body;
    const novofilme = await db.query('INSERT INTO sessao VALUES (DEFAULT, ?, ?, ?, ?, ?)', [ data_sessão, hora_sessão, preco_ingresso, id_filme, id_sala ]);
    const filme = {
        id_sessao: novofilme[0].insertId,
        data_sessão: data_sessão,
        hora_sessão: hora_sessão,
        preco_ingresso: preco_ingresso,
        id_filme: id_filme,
        id_sala: id_sala,
    };
    res.status(201).json(filme).end();
}


const listarsessao = async (req, res) => {
    try {
        const resultado = await db.query("SELECT * FROM sessao");
        res.status(200).json(resultado[0]).end();
    } catch (error) {
        res.status(500).json(error).end();
    }
};

const atualizarsessao = async (req, res) => {
    const { id_sessao, data_sessão, hora_sessão, preco_ingresso, id_filme, id_sala, } = req.body;

    try {

        const resultado = await db.query("UPDATE sessao SET data_sessão = ?, hora_sessão = ?, preco_ingresso = ?, id_filme = ?, id_sala = ? WHERE id_sessao = ?", [data_sessão, hora_sessão, preco_ingresso, id_filme, id_sala, id_sessao]);

        const novofilme = {
            id_sessao: resultado[0].insertdId,
            data_sessão: data_sessão,
            hora_sessão: hora_sessão,
            preco_ingresso: preco_ingresso,
            id_filme: id_filme,
            id_sala: id_sala,
        };

        res.status(201).json(novofilme).end();
    } catch (error) {
        res.status(500).json(error).end();
    }
};

const excluirsessao = async (req, res) => {
    const { id } = req.params;
    try {
         await db.query("DELETE FROM sessao WHERE id_sessao = ?", [id]);
        res.status(200).json({ msg: "sessao sumido com sucesso" }).end();
    } catch (error) {
        res.status(500).json(error).end();
    }
};

const quantidadeingressoporsessao = async (req, res) => {
    try {
        const resultado = await db.query("SELECT id_sessao, COUNT(*) AS total_ingressos FROM ingresso GROUP BY id_sessao");
        res.status(200).json(resultado[0]).end();
    } catch (error) {
        res.status(500).json(error).end();
    }

};


module.exports = {
    cadastrarsessao,
    listarsessao,
    atualizarsessao,
    excluirsessao,
    quantidadeingressoporsessao
};
