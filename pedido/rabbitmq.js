const amqp = require("amqplib");

const QUEUE = "fila_pedidos";

async function enviarMensagem(pedido) {

    const connection = await amqp.connect(
        "amqp://localhost"
    );

    const channel = await connection.createChannel();

    await channel.assertQueue(
        QUEUE,
        { durable: true }
    );

    channel.sendToQueue(
        QUEUE,
        Buffer.from(JSON.stringify(pedido))
    );

    console.log(
        "Mensagem enviada:",
        pedido
    );

    setTimeout(() => {
        connection.close();
    }, 500);
}

module.exports = enviarMensagem;