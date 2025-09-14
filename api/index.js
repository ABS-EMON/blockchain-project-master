const app = require('./app');
const sequelize = require('./config/mysqlConfig');
const PORT = 3002; // Using the port specified by the user

// Sync database tables with models
sequelize.sync({ force: false })
  .then(() => {
    console.log('Database tables synchronized successfully.');
    
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch(err => {
    console.error('Unable to sync database tables:', err);
    process.exit(1);
  });