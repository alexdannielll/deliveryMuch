const express = require('express');
const app = express();

const db = require('./models');
const populate = require('./populate');
const config = require('./config');

// Consumindo as mensagens de alteração de estoque de produtos - RabbitMQ Consumer
//const consumer = require('./consumerStock');

db.sequelize 
    .authenticate()
    .then(async () => {
        await db.sequelize.sync();

        // Dropando o banco de dados
        //await db.sequelize.drop();

        // Populando o banco de dados com o populate
        await populate.prod();

        // Configurando Express
        app.use(express.json());

        // Importando rotas
        const routes = require('./routes');
        app.use('/api', routes);

        // Iniciando servidor
        var server = app.listen(config.port, () => console.log('Estoque do Mercadinho do Seu Zé - Delivery Much Challenge - Em execução'));
    })
    .catch(err => {
        console.error('Unable to connect to the database:', err);
    });