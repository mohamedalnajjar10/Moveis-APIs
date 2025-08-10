const { Sequelize } = require("sequelize");
const dotenv = require("dotenv");
const path = require("path");
dotenv.config({ path: path.join(__dirname, "../config.env") });

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USERNAME,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    dialect: process.env.DB_DIALECT,
  }
);

const dbConnection = async () => {
  await sequelize.authenticate();
  console.log("Database connected successfully");
};

sequelize
  .sync()
  .then(() => {
    console.log("All models synchronized successfully");
  })
  .catch((err) => {
    console.log("Error synchronizing models", err);
  });

module.exports = { sequelize, dbConnection };
