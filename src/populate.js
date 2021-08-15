const fs = require('fs'); 
const path = require('path');
const csvParser = require('csv-parser');

const Product = require('./models').Product;

module.exports = {

    prod() {
        fs.createReadStream(path.resolve(__dirname, 'products.csv'))
        .pipe(csvParser())
        .on('data', (row) => {
            Product.create({
                name: row.name.toString(),
                price: parseFloat(row.price),
                quantity: parseInt(row.quantity)
            }).catch(err => { "Erro ao adicionar o produto: " + err });
        })
        .on('end', () => {
            console.log('Produtos do Mercadinho do Seu Ze (products.csv) adicionados no inventário com sucesso.')
        })
        .on('error', (err) => {
            console.log('Ocorreu um erro inesperado: ' + err);
        });
    }

}