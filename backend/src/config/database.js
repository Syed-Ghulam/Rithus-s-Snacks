const { Sequelize } = require("sequelize");

const sequelize = new Sequelize(
  "rithu_snacks",
  "root",
  "Syed@5438",
  {
    host: "localhost",
    dialect: "mysql",
  }
);

module.exports = sequelize;