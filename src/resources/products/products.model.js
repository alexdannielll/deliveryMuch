module.exports = (sequelize, DataTypes) => {
	var Product = sequelize.define('Products', {
        id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true, allowNull: false },
        name: { type: DataTypes.STRING(100), unique: true, allowNull: false, notEmpty: true, isAlphanumeric: true },
        price: { type: DataTypes.FLOAT, allowNull: false, notEmpty: true, isFloat: true, defaultValue: 0.0 },
        quantity: { type: DataTypes.INTEGER, allowNull: false, notEmpty: true, isInt: true, defaultValue: 0 }
    }, { paranoid: false, timestamps: false });
    
	return Product;
};