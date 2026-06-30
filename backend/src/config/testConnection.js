const sequelize = require("./database");

async function connectDB() {
  try {
    await sequelize.authenticate();

    console.log(
      "Database Connected"
    );
  } catch (error) {
    console.log(error);
  }
}

module.exports = connectDB;