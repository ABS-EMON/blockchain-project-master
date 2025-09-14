const { DataTypes } = require('sequelize');
const sequelize = require('../config/mysqlConfig');

const BlockchainProduct = sequelize.define('BlockchainProduct', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  productName: {
    type: DataTypes.STRING
  },
  description: {
    type: DataTypes.TEXT
  },
  category: {
    type: DataTypes.STRING
  },
  brand: {
    type: DataTypes.STRING
  },
  price: {
    type: DataTypes.DECIMAL(10, 2)
  },
  weight: {
    type: DataTypes.STRING
  },
  productImg: {
    type: DataTypes.TEXT
  },
  origin: {
    type: DataTypes.STRING
  },
  barcode: {
    type: DataTypes.TEXT
  },
  serialNumber: {
    type: DataTypes.STRING,
    unique: true
  },
  sellStatus: {
    type: DataTypes.ENUM('available', 'sold'),
    defaultValue: 'available'
  },
  manufacturingDate: {
    type: DataTypes.STRING
  },
  expirationDate: {
    type: DataTypes.STRING
  },
  vendorName: {
    type: DataTypes.STRING,
    defaultValue: 'vendor name'
  },
  vendorCode: {
    type: DataTypes.STRING,
    defaultValue: 'vendor code'
  },
  vendorAddress: {
    type: DataTypes.STRING,
    defaultValue: 'vendor address'
  },
  vendorPhone: {
    type: DataTypes.STRING,
    defaultValue: 'contact number'
  },
  compilanceCertificate: {
    type: DataTypes.STRING,
    defaultValue: 'compilance certificate'
  },
  safetyInfo: {
    type: DataTypes.STRING,
    defaultValue: 'safety info'
  }
}, {
  tableName: 'blockchain_products',
  timestamps: true
});

module.exports = BlockchainProduct;
