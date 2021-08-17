const amqp = require('amqplib/callback_api');
const url = process.env.AMQP_URL || 'amqp://guest:guest@localhost:5672';

module.exports = createQueueChannel;

function createQueueChannel(queueInc, queueDec, cb) {
    amqp.connect(url, onceConnected);

    function onceConnected(err, conn) {
        if (err)
            console.error('Erro de conexão ao Serviço de Estoque:', err.stack);
        else {
            //console.log('Conexão estabelecida - Serviço de Estoque - RabbitMQ');
            conn.createChannel(onceChannelCreated);
        }

        function onceChannelCreated(err, channel) {
            if (err)
                cb(err);
            else {
                //console.log('Inicializando o Canal de Comunicação - Serviço de Estoque - RabbitMQ');
                channel.assertExchange('stock', 'direct', { durable: true });
                channel.assertQueue(queueInc, {durable: true}, onceQueueIncCreated);
            }

            function onceQueueIncCreated(err) {
                if (err)
                    cb(err);
                else {
                    channel.bindQueue(queueInc, 'stock', 'incremented');
                    channel.assertQueue(queueDec, {durable: true}, onceQueueDecCreated);
                }

                function onceQueueDecCreated(err) {
                    if (err)
                        cb(err);
                    else {
                        channel.bindQueue(queueDec, 'stock', 'decremented');
                        cb(null, channel, conn);
                    }
                }
            }
        }
    }
}