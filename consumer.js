const amqp = require('amqplib');
const estoque = [
   {id: 1, nome: 'Produto A', preco: 10.99, quantidade: 100},
   {id: 2, nome: 'Produto B', preco: 5.49, quantidade: 50},
   {id: 3, nome: 'Produto C', preco: 20.00, quantidade: 20}
];

async function consume() {
  try {
    const connection = await amqp.connect('amqp://localhost');
    const channel = await connection.createChannel();

    const queue = 'novo_pedido';

    await channel.assertQueue(queue, {
      durable: false
    });

    console.log('Aguardando mensagens...');

    channel.consume(queue, (msg) => {
    const message = msg.content.toString();

    const produto = JSON.parse(message);
    //atualizar estoque, processar pedido, etc

    const produtoEstoque = estoque.find(p => p.id === produto.id);
    produtoEstoque.quantidade -= produto.quantidade;

    console.log('Estoque atualizado:', produtoEstoque);

    console.log('Mensagem recebida:', message);

     // remove da fila
      channel.ack(msg);
    }, {
      noAck: false
    });

  } catch (error) {
    console.error(error);
  }
}

consume();