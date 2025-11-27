const express = require("express");

const salasControllers = require("../controllers/salas.controllers");

const salaRoutes = express.Router();

salaRoutes.post("/sala/cadastrar/", salasControllers.cadastrarsala);
salaRoutes.get("/sala/listar/", salasControllers.listarsala); 
salaRoutes.put("/sala/atualizar/", salasControllers.atualizarsala);
salaRoutes.delete("/sala/excluir/:nome_sala", salasControllers.excluirsala);

module.exports = salaRoutes;