const express = require("express");
const pedidos = require("./pedidos");
const enviarMensagem = require("./rabbitmq");

const app = express();

app.use(express.json());

app.post("/pedidos", async (req, res) => {

    const pedido = {
        id: pedidos.length + 1,
        produto: req.body.produto,
        quantidade: req.body.quantidade
    };

    pedidos.push(pedido);

    await enviarMensagem(pedido);

    res.status(201).json({
        mensagem: "Pedido criado",
        pedido
    });

});

app.get("/pedidos", (req, res) => {
    res.json(pedidos);
});

app.listen(3000, () => {
    console.log(
        "Pedido Service rodando na porta 3000"
    );
});