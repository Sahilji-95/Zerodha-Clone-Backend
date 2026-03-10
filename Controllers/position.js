const { PositionsModel } = require("../Models/PositionsModel");

module.exports.allPositions = async (req, res) => {
  let allPositions = await PositionsModel.find({ userId: req.userId });
  res.json(allPositions);
};
