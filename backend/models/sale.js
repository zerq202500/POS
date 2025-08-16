'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Sale extends Model {
    static associate(models) {
      // A sale belongs to a user
      Sale.belongsTo(models.User, { foreignKey: 'userId' });
      // A sale has many sale items
      Sale.hasMany(models.SaleItem, { foreignKey: 'saleId' });
    }
  }
  Sale.init({
    sale_date: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW
    },
    total_amount: DataTypes.DECIMAL(10, 2),
    userId: {
      type: DataTypes.INTEGER,
      references: {
        model: 'Users', // 'Users' is the table name
        key: 'id'
      }
    }
  }, {
    sequelize,
    modelName: 'Sale',
  });
  return Sale;
};
