const { Schema } = require("mongoose");

const HoldingsSchema = new Schema({
  name: { type: String },
  qty: { type: Number },
  avg: { type: Number },
  price: { type: Number },
  net: { type: String },
  day: { type: String },
  userId: {
    type: Schema.Types.ObjectId,
    ref: "User",
  },
});

module.exports = { HoldingsSchema };
