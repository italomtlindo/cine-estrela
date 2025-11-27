const express = require('express');
const cors = require('cors');

const filmesRoutes = require("./src/routes/filmes.routes");
const ingressosRoutes = require("./src/routes/ingessos.routes");
const salasRoutes = require("./src/routes/salas.routes")
const sessaosRoutes = require("./src/routes/sessaos.routes");

const app = express();


app.use(express.json());
app.use(cors());

app.use(filmesRoutes);
app.use(ingressosRoutes);
app.use(salasRoutes);
app.use(sessaosRoutes);

app.listen(3000, () => {
    console.log("Servidor Online");
});