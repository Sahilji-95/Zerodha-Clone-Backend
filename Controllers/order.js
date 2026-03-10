const { OrdersModel } = require("../Models/OrdersModel");

module.exports.allOrders = async (req, res) => {
  let allOrders = await OrdersModel.find({ userId: req.userId });
  res.json(allOrders);
};

module.exports.newOrder = async (req, res) => {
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
};
