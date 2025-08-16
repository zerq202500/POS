'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class SaleItem extends Model {
    static associate(models) {
      // A sale item belongs to a sale
      SaleItem.belongsTo(models.Sale, { foreignKey: 'saleId' });
      // A sale item belongs to a product
      SaleItem.belongsTo(models.Product, { foreignKey: 'productId' });
    }
  }
  SaleItem.init({
    quantity: DataTypes.INTEGER,
    unit_price: DataTypes.DECIMAL(10, 2), // Price at the time of sale
    saleId: {
      type: DataTypes.INTEGER,
      references: {
        model: 'Sales',
        key: 'id'
      }
    },
    productId: {
      type: DataTypes.INTEGER,
      references: {
        model: 'Products',
        key: 'id'
      }
    }
  }, {
    sequelize,
    modelName: 'SaleItem',
  });
  return SaleItem;
};
