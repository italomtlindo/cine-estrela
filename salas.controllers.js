const db = require('../data/connection');

const cadastrarsala = async (req, res) => {
    const {  id_sala, nome_sala, capacidade, tipo_sala} = req.body;
    const novosala = await db.query('INSERT INTO sala VALUES (DEFAULT, ?, ?, ?)', [nome_sala, capacidade, tipo_sala]);
    const sala = {
        id_sala: novosala[0].insertId,
        nome_sala: nome_sala,
        capacidade: capacidade,
        tipo_sala: tipo_sala,
    };
    res.status(201).json(sala).end();
}


const listarsala = async (req, res) => {
    try {
        const resultado = await db.query("SELECT * FROM sala");
        res.status(200).json(resultado[0]).end();
    } catch (error) {
        res.status(500).json(error).end();
    }
};

const atualizarsala = async (req, res) => {
    const {id_sala, nome_sala, capacidade, tipo_sala} = req.body;

    try {

        const resultado = await db.query("UPDATE sala SET nome_sala = ?, capacidade = ?, tipo_sala = ? WHERE  id_sala = ?", [nome_sala, capacidade, tipo_sala, id_sala]);

        const novosala = {
            id_sala: resultado[0].insertdId,
            nome_sala: nome_sala,
            capacidade: capacidade,
            tipo_sala: tipo_sala,
        };

        res.status(201).json(novosala).end();
    } catch (error) {
        res.status(500).json(error).end();
    }
};

const excluirsala = async (req, res) => {
    const { id } = req.params;
    try {
         await db.query("DELETE FROM sala WHERE id_sala = ?", [id]);
        res.status(200).json({ msg: "sala sumido com sucesso" }).end();
    } catch (error) {
        res.status(500).json(error).end();
    }
};

module.exports = {
    cadastrarsala,
    listarsala,
    atualizarsala,
    excluirsala
};