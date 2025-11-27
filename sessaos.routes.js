const express = require("express");

const sessaosControllers = require("../controllers/sessaos.controllers");

const sessaoRoutes = express.Router();

sessaoRoutes.post("/sessao/cadastrar/", sessaosControllers.cadastrarsessao);
sessaoRoutes.get("/sessao/listar/", sessaosControllers.listarsessao); 
sessaoRoutes.put("/sessao/atualizar/", sessaosControllers.atualizarsessao);
sessaoRoutes.delete("/sessao/excluir/:data_sessao", sessaosControllers.excluirsessao);
sessaoRoutes.get("/sessao/ingressoporsessao/", sessaosControllers.quantidadeingressoporsessao);

module.exports = sessaoRoutes;