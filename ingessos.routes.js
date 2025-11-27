const express = require("express");

const ingressosControllers = require("../controllers/ingressos.controllers");

const ingressoRoutes = express.Router();

ingressoRoutes.post("/ingresso/cadastrar", ingressosControllers.cadastrarIngresso);
ingressoRoutes.get("/ingresso/listar/", ingressosControllers.listarIngresso); 
ingressoRoutes.put("/ingresso/atualizar/", ingressosControllers.atualizarIngresso);
ingressoRoutes.delete("/ingresso/excluir/:id", ingressosControllers.excluirIngresso);
ingressoRoutes.get("/ingresso/maiorbilheteria/", ingressosControllers.filmemaiorbilheteria);
ingressoRoutes.get("/ingressos/nodia/:data_sessao", ingressosControllers.totalvendasnodia);

module.exports = ingressoRoutes;