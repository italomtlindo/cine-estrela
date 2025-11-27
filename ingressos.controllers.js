const db = require('../data/connection');

const cadastrarIngresso = async (req, res) => {
    const {  id_ingresso, id_sessao, data_venda, valor_pago, forma_pagamento, assento, } = req.body;
    const novoingresso = await db.query('INSERT INTO ingresso VALUES (DEFAULT, ?, ?, ?, ?, ?)', [id_sessao, data_venda, valor_pago, forma_pagamento, assento,]);
    const ingresso = {
        id_ingresso: novoingresso[0].insertId,
        id_sessao: id_sessao,
        data_venda: data_venda,
        valor_pago: valor_pago,
        forma_pagamento: forma_pagamento,
        assento: assento,
    };
    res.status(201).json(ingresso).end();
}


const listarIngresso = async (req, res) => {
    try {
        const resultado = await db.query("SELECT * FROM ingresso");
        res.status(200).json(resultado[0]).end();
    } catch (error) {
        res.status(500).json(error).end();
    }
};

const atualizarIngresso = async (req, res) => {
    const {id_ingresso, id_sessao, data_venda, valor_pago, forma_pagamento, assento,} = req.body;

    try {

        const resultado = await db.query("UPDATE ingresso SET id_sessao = ?, data_venda = ?, valor_pago = ?, forma_pagamento = ?, assento = ? WHERE  id_ingresso = ?", [id_sessao, data_venda, valor_pago, forma_pagamento, assento, id_ingresso]);

        const novoingresso = {
            id_ingresso: resultado[0].insertdId,
            id_sessao: id_sessao,
            data_venda: data_venda,
            valor_pago: valor_pago,
            forma_pagamento: forma_pagamento,
            assento: assento,
        };

        res.status(201).json(novoingresso).end();
    } catch (error) {
        res.status(500).json(error).end();
    }
};

const excluirIngresso = async (req, res) => {
    const { id } = req.params;
    try {
         await db.query("DELETE FROM ingresso WHERE id_ingresso = ?", [id]);
        res.status(200).json({ msg: "ingresso sumido com sucesso" }).end();
    } catch (error) {
        res.status(500).json(error).end();
    }
};

const filmemaiorbilheteria = async (req, res) => {
    try {
        const resultado = await db.query(`SELECT filme.titulo,
COUNT(ingresso.id_ingresso) AS quantidade
FROM ingresso
INNER JOIN sessao ON sessao.id_sessao = ingresso.id_sessao
INNER JOIN filme ON sessao.id_filme = filme.id_filme
GROUP BY filme.titulo 
ORDER BY quantidade DESC`);
        res.status(200).json(resultado[0]).end();
    } catch (error) {
        res.status(500).json(error).end();
    }

};

const totalvendasnodia = async (req, res) => {
    const { data_sessao } = req.params;
    
    try {
        const resultado = await db.query(`SELECT SUM(valor_pago) AS total_vendas FROM ingresso WHERE DATE(data_venda) = ?`,[data_sessao]);
        res.status(200).json(resultado[0]).end();
    } catch (error) {
        res.status(500).json(error).end();
    }

};

module.exports = {
    cadastrarIngresso,
    listarIngresso,
    atualizarIngresso,
    excluirIngresso,
    filmemaiorbilheteria,
    totalvendasnodia
};