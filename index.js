require("dotenv").config();
const express = require("express");

const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const authRoutes = require("./Routes/users");

const { HoldingsModel } = require("./Models/HoldingsModel");
const { PositionsModel } = require("./Models/PositionsModel");
const { OrdersModel } = require("./Models/OrdersModel");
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

app.use("/auth", authRoutes);

const PORT = process.env.PORT || 3002;
const uri = process.env.MONGO_URL;

app.get("/allHoldings", authMiddleware, async (req, res) => {
  let allHoldings = await HoldingsModel.find({ userId: req.userId });
  res.json(allHoldings);
});

app.get("/allPositions", authMiddleware, async (req, res) => {
  let allPositions = await PositionsModel.find({ userId: req.userId });
  res.json(allPositions);
});

app.get("/allOrders", authMiddleware, async (req, res) => {
  let allOrders = await OrdersModel.find({ userId: req.userId });
  res.json(allOrders);
});

app.post("/newOrder", authMiddleware, async (req, res) => {
  let { name, qty, price, mode } = req.body;
  let order = new OrdersModel({
    name: name,
    qty: qty,
    price: price,
    mode: mode,
    userId: req.userId,
  });
  order.save();

  res.send("Order Placed");
});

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
