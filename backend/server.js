const app = require("./src/app");
const sequelize = require("./src/config/database");

// Register Model
require("./src/models/Product");

const PORT = 5000;

async function startServer() {
  try {
    await sequelize.authenticate();
    console.log("Database Connected");

    await sequelize.sync();
    console.log("Tables Created");

    app.listen(PORT, () => {
      console.log(
        `Server running on port ${PORT}`
      );
    });
  } catch (error) {
    console.log(error);
  }
}

startServer();