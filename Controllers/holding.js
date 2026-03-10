const { HoldingsModel } = require("../Models/HoldingsModel");

module.exports.allHoldings = async (req, res) => {
  let allHoldings = await HoldingsModel.find({ userId: req.userId });
  res.json(allHoldings);
};
