const HttpStatus = require('http-status-codes');
const Product = require('../../models').Product;

exports.findByName = async (req, res) => {
    let product = {};
    let messages = [];
    let statusCode = HttpStatus.INTERNAL_SERVER_ERROR;
    let { name } = req.params;

    try {                     
        const findProduct = await Product.findOne({ where: { name: name } });

        if (findProduct) {
            product = { name: findProduct.name, price: findProduct.price, quantity: findProduct.quantity };
            statusCode = HttpStatus.OK;
            messages.push(`Informações do produto ${name} retornadas com sucesso.`);       
        } else {
            product = {};
            statusCode = HttpStatus.NOT_FOUND;
            messages.push(`O produto ${name} não foi encontrado no inventário do Mercadinho do Seu Zé.`);
        }

        return res.status(statusCode).json({ product, messages });
    } catch (err) {        
        if (err.errors) {
            messages.push(err.errors[0].message);
            err = err.errors;
        }

        return res.status(statusCode).json({ product: {}, messages });
    }
}