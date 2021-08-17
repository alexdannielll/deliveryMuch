const Product = require('./models').Product;
const Channel = require('./channelStock');
const queueInc = 'incrementedQueue';
const queueDec = 'decrementedQueue';

Channel(queueInc, queueDec, function(err, channel, conn) {  
    if (err)
        console.error(err.stack);
    else {
        //console.log('Canal e Filas em execução - Serviço de Estoque - RabbitMQ');
        consumeInc();
    }

    function consumeInc() {
        channel.get(queueInc, {}, onConsumeInc);

        async function onConsumeInc(err, msg) {
            if (err)
                console.warn(err.message);
            else if (msg) {
                let name = msg.content.toString().replace(/"/g, "");
                let findProduct = await Product.findOne({ where: { name: name } });
                
                if (findProduct) {
                    findProduct.quantity = findProduct.quantity + 1;
                    await findProduct.save();

                    console.log('%s adicionado ao Estoque', findProduct.name);
                } else
                    console.log(`O produto ${name} não foi encontrado no inventário do Mercadinho do Seu Zé.`);

                setTimeout(function() {
                    channel.ack(msg);
                    consumeDec();
                }, 1e3);
            }
            else {
                //console.log('Sem produtos para adicionar...');
                setTimeout(consumeDec, 1e3);
            }
        }
    }

    function consumeDec() {
        channel.get(queueDec, {}, onConsumeDec);

        async function onConsumeDec(err, msg) {
            if (err)
                console.warn(err.message);
            else if (msg) {
                let name = msg.content.toString().replace(/"/g, "");
                let findProduct = await Product.findOne({ where: { name: name } });
                
                if (findProduct) {
                    if (findProduct.quantity > 0) {
                        findProduct.quantity = findProduct.quantity - 1;
                        await findProduct.save();

                        console.log('%s retirado do Estoque', findProduct.name);
                    } else
                        console.log(`O produto ${findProduct.name} está em falta no Estoque. Não será possível retirá-lo.`);
                } else
                    console.log(`O produto ${name} não foi encontrado no inventário do Mercadinho do Seu Zé.`);

                setTimeout(function() {
                    channel.ack(msg);
                    consumeInc();
                }, 1e3);
            }
            else {
                //console.log('Sem produtos para retirar...');
                setTimeout(consumeInc, 1e3);
            }
        }
    }
});