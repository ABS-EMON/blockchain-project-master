const { Sequelize } = require('sequelize');
require('dotenv').config();

// Create a connection to the database
const sequelize = new Sequelize(
  'authenticity_products', // DB_NAME
  'root', // DB_USER
  '', // DB_PASSWORD (empty as provided by user)
  {
    host: 'localhost', // DB_HOST
    port: 3306, // DB_PORT
    dialect: 'mysql',
    logging: false, // Set to console.log to see SQL queries
    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000
    }
  }
);

// Test the connection
sequelize
  .authenticate()
  .then(() => {
    console.log('MySQL connection has been established successfully.');
  })
  .catch(err => {
    console.error('Unable to connect to the database:', err);
  });

module.exports = sequelize;
