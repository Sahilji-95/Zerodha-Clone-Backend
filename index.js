require("dotenv").config();
const express = require("express");

const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const userRoutes = require("./Routes/users");
const positionRoute = require("./Routes/position");
const holdingRoute = require("./Routes/holding");
const orderRoute = require("./Routes/order");

const { usersModel } = require("./Schemas/UsersSchema");

const { authMiddleware } = require("./Middleware/authMiddelware");

const app = express();

app.use(
  cors({
    origin: ["http://localhost:3000", "http://localhost:3001"],
    credentials: true,
  }),
);
app.use(bodyParser.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

const PORT = process.env.PORT || 3002;
const uri = process.env.MONGO_URL;

app.use("/user", userRoutes);
app.use("/", positionRoute);
app.use("/", holdingRoute);
app.use("/", orderRoute);

app.get("/me", authMiddleware, async (req, res) => {
  const user = await usersModel.findById(req.userId).select("-password");
  res.json(user);
});

app.listen(PORT, (req, res) => {
  console.log("App started ");
  mongoose
    .connect(uri)
    .then(() => console.log("MongoDB connected"))
    .catch((err) => console.log(err));
});
