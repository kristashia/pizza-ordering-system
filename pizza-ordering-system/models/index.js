const { Sequelize, DataTypes } = require("sequelize");
const path = require("path");

// Create SQLite database connection
const sequelize = new Sequelize({
  dialect: "sqlite",
  storage: path.join(__dirname, "../database.sqlite"), // file saved in project root
});

// Import models
const Customer = require("./customer")(sequelize, DataTypes);
const Order = require("./order")(sequelize, DataTypes);

// Associations
Customer.hasMany(Order, { foreignKey: "customerId" });
Order.belongsTo(Customer, { foreignKey: "customerId" });

const db = {
  sequelize,
  Sequelize,
  Customer,
  Order,
};

module.exports = db;
