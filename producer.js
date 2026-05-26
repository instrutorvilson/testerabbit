const amqp = require('amqplib');

async function sendMessage() {
  try {
    const connection = await amqp.connect('amqp://localhost');
    const channel = await connection.createChannel();

    const queue = 'fila_teste';

    await channel.assertQueue(queue, {
      durable: false
    });

    const message = `Mensagem enviada em ${new Date()}`;

    channel.sendToQueue(queue, Buffer.from(message));

    console.log('Mensagem enviada:', message);

    setTimeout(() => {
      connection.close();
    }, 500);

  } catch (error) {
    console.error(error);
  }
}

sendMessage();