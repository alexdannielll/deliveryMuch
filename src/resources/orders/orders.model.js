module.exports = (sequelize, DataTypes) => {
	var Order = sequelize.define('Orders', {
        id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true, allowNull: false },
        products: { type: DataTypes.ARRAY(DataTypes.JSON), allowNull: false, notEmpty: true },
        total: { type: DataTypes.FLOAT, allowNull: false, notEmpty: true, isFloat: true, defaultValue: 0.0 }
    }, { paranoid: false, timestamps: false });
    
	return Order;
};