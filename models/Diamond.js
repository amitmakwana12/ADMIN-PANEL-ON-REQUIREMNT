const mongoose = require("mongoose");

const DiamondSchema = new mongoose.Schema(
  {
    cut: {
      type: String,
      required: true,
    },
    carat: {
      type: Number,
      required: true,
    },
    color: {
      type: String,
      required: true,
    },
    clarity: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    shape: {
      type: String,
      required: true,
    },
    polish: {
      type: String,
      required: true,
    },
    kapan: {
      type: String,
      required: true,
    },
    series_no: {
      type: String,
      required: true,
    },
    
  },
  { timestamps: true }
);

module.exports = mongoose.model("Diamond", DiamondSchema);
