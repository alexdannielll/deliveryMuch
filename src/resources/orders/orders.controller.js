const HttpStatus = require('http-status-codes');
const Order = require('../../models').Order;
const Product = require('../../models').Product;
const validatorOrder = require('./orders.validator');

exports.getAll = async (req, res) => {
    let orders = {};
    let messages = [];
    let statusCode = HttpStatus.INTERNAL_SERVER_ERROR;

    try {
        orders = await Order.findAll({ distinct: true });

        statusCode = HttpStatus.OK;
        messages.push('Listas de pedidos retornadas com sucesso.');        

        return res.status(statusCode).json({ orders, messages });
    } catch (err) {
        if (err.errors) {
            messages.push(err.errors[0].message);
            err = err.errors;
        }

        return res.status(statusCode).json({ orders: {}, messages });
    }
}

exports.findById = async (req, res) => {
    let order = {};
    let messages = [];
    let statusCode = HttpStatus.INTERNAL_SERVER_ERROR;
    let { id } = req.params;

    try {                     
        const findOrder = await Order.findOne({ where: { id: id } });                                               
        
        if (findOrder) {
            order = findOrder;
            statusCode = HttpStatus.OK;
            messages.push(`Informações do pedido ${id} retornadas com sucesso.`);       
        } else {
            order = {};
            statusCode = HttpStatus.NOT_FOUND;
            messages.push(`O pedido ${id} não foi encontrado no sistema.`);
        }

        return res.status(statusCode).json({ order, messages });
    } catch (err) {        
        if (err.errors) {
            messages.push(err.errors[0].message);
            err = err.errors;
        }

        return res.status(statusCode).json({ order: {}, messages });
    }
}

exports.create = async (req, res) => {
    let order = {};
    let messages = [];
    let statusCode = HttpStatus.INTERNAL_SERVER_ERROR;
    let { products } = req.body;
    let productsArray = [];
    let total = 0.0;
    let validOrder = false;

    try {
        const { isValidOrder, errorsOrder } = validatorOrder.add({ products });
        
        if (isValidOrder) {

            for (let i = 0; i < products.length; i++) {

                let findProduct = await Product.findOne({ where: { name: products[i].name } });
                
                if (findProduct) {
                    if (findProduct.quantity > 0) {
                        if (findProduct.quantity >= products[i].quantity) {
                            findProduct.quantity = findProduct.quantity - products[i].quantity;
                            await findProduct.save();

                            productsArray.push({ name: products[i].name, quantity: products[i].quantity, price: findProduct.price });
                            total = total + (products[i].quantity * findProduct.price);
                            validOrder = true;
                        } else
                            messages.push(`Não será possível vender o produto ${products[i].name}. A quantidade disponível no estoque é inferior à quantidade requisitada no pedido.`);
                    } else
                        messages.push(`Não será possível vender o produto ${products[i].name}. O produto está em falta no estoque.`);
                } else
                    messages.push(`O produto ${products[i].name} não foi encontrado no inventário do Mercadinho do Seu Zé.`);
                
            }

            if (validOrder) {
                order = await Order.create({ products: productsArray, total: total });            
                messages.push('Pedido registrado com sucesso.');
            } else {
                order = {};
                messages.push('Não foi possível registrar o seu pedido.');
            }

            statusCode = HttpStatus.OK;

        } else {
            order = {};
            errorsOrder.map(error => messages.push(error));
            statusCode = HttpStatus.UNPROCESSABLE_ENTITY;
        }

        return res.status(statusCode).json({ order, messages });
    } catch (err) {        
        if (err.errors) {
            messages.push(err.errors[0].message);
            err = err.errors;
        }

        return res.status(statusCode).json({ order: {}, messages });
    }
}