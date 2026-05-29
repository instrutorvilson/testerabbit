const express = require("express");
const estoque = require("./estoque");
const consumirMensagens = require("./rabbitmq");

const app = express();

app.use(express.json());

consumirMensagens();

app.get("/estoque", (req, res) => {
    res.json(estoque);
});

app.listen(4000, () => {

    console.log(
        "Estoque Service rodando na porta 4000"
    );

});