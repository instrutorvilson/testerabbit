const amqp = require("amqplib");
const estoque = require("./estoque");

const QUEUE = "fila_pedidos";

async function consumirMensagens() {

    const connection = await amqp.connect("amqp://localhost");

    const channel = await connection.createChannel();

    await channel.assertQueue(
        QUEUE,
        { durable: true }
    );

    console.log(
        "Aguardando pedidos..."
    );

    channel.consume(
        QUEUE,
        (msg) => {

            const pedido =
                JSON.parse(
                    msg.content.toString()
                );

            const produto =
                estoque.find(
                    p => p.produto === pedido.produto
                );

            if (produto) {

                produto.quantidade -=
                    pedido.quantidade;

                console.log(
                    `Produto: ${produto.produto}`
                );

                console.log(
                    `Estoque restante: ${produto.quantidade}`
                );
            }
            else {

                console.log(
                    "Produto não encontrado"
                );
            }

            channel.ack(msg);
        }
    );
}

module.exports = consumirMensagens;