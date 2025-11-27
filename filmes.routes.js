const express = require("express");

const filmesControllers = require("../controllers/filmes.controllers");

const filmeRoutes = express.Router();

filmeRoutes.post("/filme", filmesControllers.cadastrarfilme);
filmeRoutes.get("/filme/listar/", filmesControllers.listarfilme); 
filmeRoutes.put("/filme/atualizar/", filmesControllers.atualizarfilme);
filmeRoutes.delete("/filme/excluir/:id", filmesControllers.excluirfilme);
filmeRoutes.get("/filmes/filmesespecificos/", filmesControllers.filmessalaespecifica);

module.exports = filmeRoutes;