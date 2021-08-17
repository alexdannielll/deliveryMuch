const validator = require('validator');

const invalidFieldMessages = {
    nameLength: "Todos os nomes dos produtos da lista de pedidos devem conter entre 1 e 100 caracteres.",
    nameNotEmpty: "Todos os nomes dos produtos da lista de pedidos devem conter pelo menos um caractere.",
    nameIsAlphaNum: "Todos os nomes dos produtos da lista de pedidos devem conter somente caracteres alfanuméricos.",
    nameNotNull: "Informe o nome de cada um dos produtos da lista de pedidos.",
    quantityIsInt: "A quantidade de cada um dos produtos da lista de pedidos deve ser do tipo inteiro.",
    quantityNotNull: "Informe a quantidade para cada um dos produtos da lista de pedidos.",
    productsArrayNotEmpty: "A Lista de pedidos não pode ser vazia."
}

module.exports = {

    add(data) {
        let model = {};
        
        if (Array.isArray(data.products) && data.products.length > 0) {
            
            for (let i = 0; i < data.products.length; i++) {
                model.nameLength = model.nameNotEmpty = model.nameIsAlphaNum = 
                model.nameNotNull = model.quantityIsInt = model.quantityNotNull = true;
                
                if (data.products[i].name !== undefined && data.products[i].name !== null) {
                    model.nameLength = validator.isLength(data.products[i].name, {min: 1, max: 100});
                    data.products[i].name = data.products[i].name.replace(/(\s)+/g,' ').trim();
                    model.nameNotEmpty = !validator.isEmpty(data.products[i].name);
                    //model.nameIsAlphaNum = validator.isAlphanumeric(data.products[i].name);
                } else {
                    model.nameNotNull = false;
                }
                
                if (data.products[i].quantity !== undefined && data.products[i].quantity !== null)
                    model.quantityIsInt = validator.isInt(data.products[i].quantity.toString());
                else
                    model.quantityNotNull = false;

                if (!(model.nameLength && model.nameNotEmpty && model.nameIsAlphaNum &&
                    model.nameNotNull && model.quantityIsInt && model.quantityNotNull))
                        break;
            }
            
        } else
            model.productsArrayNotEmpty = false;
        
        let isValidOrder = true;
        let invalidFieldsOrder = [];
        let errorsOrder = [];

        for(let att in model){
            isValidOrder = isValidOrder && model[att];

            if(!model[att]){
                invalidFieldsOrder.push(att);
                errorsOrder.push(invalidFieldMessages[att]);
            }
        }

        return { isValidOrder, errorsOrder };
    }

}