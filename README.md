# deliveryMuch

## Backend Challenge Delivery Much

O Desafio foi realizado em Node.js, tendo como BD o PostgreSQL. O mapeamento objeto/relacional foi construído a partir do [Sequelize](https://sequelize.org/). Para execução da API, execute os seguintes passos:

1. Crie um banco PostgreSQL com as configurações descritas no arquivo [config.js](src/config.js);
2. Execute o servidor através do seguinte comando:

```shell
$ npm run start
```

3. No arquivo [index.js](src/index.js) mantenha as linhas 9 e 17 comentadas. Elas são responsáveis por consumir as mensagens do serviço de estoque e por apagar o banco, respectivamente. Em parelelo, mantenha a linha 20 descomentada. Nela encontra-se o comando responsável por popular o banco de dados através do arquivo [products.csv](src/products.csv). Feito isto, salve o arquivo e aguarde o servidor reinicializar. Logo abaixo estão descritas as linhas citadas:

```
9   const consumer = require('./consumerStock');
17  await db.sequelize.drop();
20  await populate.prod();
```

4. Caso haja necessidade de apagar o banco, descomente a linha 17 e comente a linha 20 do arquivo [index.js](src/index.js). Salve as alterações e aguarde o servidor reinicializar;

5. Após o populate, comente as linhas 17 e 20 do arquivo [index.js](src/index.js). Em seguida, execute o arquivo [docker-compose](docker-compose.yml) através do seguinte comando:

```shell
$ docker-compose up
```

6. Com isso, o serviço de estoque será inicializado, e você verá o log dos produtos a serem adicionados ou subtraídos do estoque:

```shell
stock-service_1  | Message sent to incremented:
stock-service_1  |     Tea
stock-service_1  | Message sent to decremented:
stock-service_1  |     Coffee
```

7. Por fim, descomente a linha 9 do arquivo [index.js](src/index.js) referente ao consumo das mensagens provenientes do serviço RabbitMQ. Salve o arquivo e espere o servidor reinicializar. Neste momento, você verá os produtos sendo adicionados e retirados do banco de dados conforme o exemplo a seguir:

```shell
Caraway adicionado ao Estoque
O produto Kiwi está em falta no Estoque. Não será possível retirá-lo.
Cumin adicionado ao Estoque
O produto Cauliflower está em falta no Estoque. Não será possível retirá-lo.
Chinese cabbage adicionado ao Estoque
Cumin retirado do Estoque
Pigeon pea adicionado ao Estoque
Cumin retirado do Estoque
```

8. Se a quantidade do produto estiver esgotada no estoque, será retornada uma mensagem informando que não será possível retirar o produto. Foram criadas duas filas. Uma para a routing key `incremented` chamada de `incrementedQueue`, e outra para a routing key `decremented` chamada de `decrementedQueue`. Toda a configuração de consumo de mensagens do RabbitMQ estão disponíveis nos arquivos [channelStock.js](src/channelStock.js) e [consumerStock.js](src/consumerStock.js). Vale salientar que o consumo das mensagens ocorre de maneira alternada. Ou seja, é consumida uma mensagem da fila `incrementedQueue`, e em seguida uma mensagem da fila `decrementedQueue`;

9. Os quatro endpoints para fazer as ações de criar e buscar pedidos e produtos foram feitos conforme solicitado no desafio, tendo como diferencial na resposta de cada requisição um array de mensagens de validação. A URL base para a execução dos endpoints é: `http://localhost:3001/api`. Segue um exemplo da resposta de registro de um novo pedido:

```json
{
    "order": {
        "id": 4,
        "products": [
            {
                "name": "Cashew nut",
                "quantity": 2,
                "price": 6.68
            }
        ],
        "total": 13.36
    },
    "messages": [
        "Pedido registrado com sucesso."
    ]
}
```

10. Quaisquer dúvidas ou sugestões, enviar para [alexdannielll@protonmail.com]