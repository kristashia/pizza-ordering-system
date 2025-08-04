module.exports = (sequelize, DataTypes) => {
  const Order = sequelize.define("Order", {
    size: { type: DataTypes.STRING, allowNull: false },
    toppings: DataTypes.STRING,
    notes: DataTypes.TEXT,
    total: DataTypes.FLOAT,
    status: {
      type: DataTypes.ENUM("New", "Processing", "Completed"),
      defaultValue: "New",
    },
  });

  return Order;
};
