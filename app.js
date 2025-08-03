const express = require("express");
const dotenv = require("dotenv");
const path = require("path");
const cors = require("cors");
const { dbConnection } = require("./config/database");

const ApiError = require("./utils/apiError");
const globalError = require("./Middlewares/globalErrorHandler");
dotenv.config({ path: ".env" });

require("./Models/relations");

const userRoute = require("./Routes/userRoute");
const moviesRoute = require("./Routes/moviesRoute");
const reviewRoute = require("./Routes/reviewRoute");
const authRoute = require("./Routes/authRoute");

dbConnection();

const app = express();

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

// Routes
app.use("/users", userRoute);
app.use("/movies", moviesRoute);
app.use("/reviews", reviewRoute);
app.use("/auth", authRoute);

app.get("/", (req, res) => {
  res.send("Server is working");
});

app.all(/(.*)/, (req, res, next) => {
  next(new ApiError(`Can't find ${req.originalUrl} on this server`, 404));
});

// Global error handling middleware for express
app.use(globalError);

const PORT = process.env.PORT || 8000;
const server = app.listen(PORT, () => {
  console.log(`Your server is running on port: ${PORT}`);
});
