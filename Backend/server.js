// import
require("dotenv").config();
const express = require("express");
const morgan = require("morgan");
const cors = require("cors");
const bodyParse = require("body-parser");

const logRouter = require("./src/routes/log.routes");
const userRouter = require("./src/routes/user.routes");
const connectDB = require("./src/config/db");
const notFound = require("./src/middlewares/notFound.middleware");
const errorHandler = require("./src/middlewares/error.middleware");

// เรียกใช้ express
const app = express();
const PORT = process.env.PORT || 3000;

connectDB();

// middleware
app.use(morgan("dev"));
app.use(cors());
app.use(bodyParse.json({ limit: "10mb" }));

// Router
app.use("/api", logRouter);
app.use("/api", userRouter);
app.use(notFound);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
