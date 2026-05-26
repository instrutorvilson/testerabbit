const amqp = require('amqplib');

async function sendMessage() {
  try {
    const connection = await amqp.connect('amqp://localhost');
    const channel = await connection.createChannel();

    const queue = 'novo_pedido';

    await channel.assertQueue(queue, {
      durable: false
    });

    const produto = {id: 1, nome: 'Produto A', preco: 10.99, quantidade: 2};
   
    channel.sendToQueue(queue, Buffer.from(JSON.stringify(produto)));

    console.log('Produto enviado:', produto);

    setTimeout(() => {
      connection.close();
    }, 500);

  } catch (error) {
    console.error(error);
  }
}

sendMessage();