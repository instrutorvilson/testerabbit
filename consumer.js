const amqp = require('amqplib');

async function consume() {
  try {
    const connection = await amqp.connect('amqp://localhost');
    const channel = await connection.createChannel();

    const queue = 'fila_teste';

    await channel.assertQueue(queue, {
      durable: false
    });

    console.log('Aguardando mensagens...');

    channel.consume(queue, (msg) => {
      const message = msg.content.toString();

      console.log('Mensagem recebida:', message);
    }, {
      noAck: true
    });

  } catch (error) {
    console.error(error);
  }
}

consume();