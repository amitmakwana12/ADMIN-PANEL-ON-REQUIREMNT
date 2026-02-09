const express = require("express");
const router = express.Router();
const Diamond = require("../models/Diamond");
const auth = require("../middleware/auth");
const { sendDiamondAddedNotification, sendDiamondUpdatedNotification, sendDiamondDeletedNotification } = require("../utils/email");

// ADD
router.post("/", auth, async (req, res) => {
  const { cut, carat, color, clarity, price, shape, polish, kapan, series_no } = req.body;
  const diamond = await Diamond.create({
    cut,
    carat,
    color,
    clarity,
    price,
    shape,
    polish,
    kapan,
    series_no,
  });
  await sendDiamondAddedNotification(diamond);
  res.json(diamond);
});

// GET ALL
router.get("/", auth, async (req, res) => {
  const data = await Diamond.find().sort({ createdAt: -1 });
  res.json(data);
});

// FILTER
router.get("/filter", auth, async (req, res) => {
  try {
    const { cut, shape, polish, price } = req.query;
    let filter = {};
    if (cut) filter.cut = cut;
    if (shape) filter.shape = shape;
    if (polish) filter.polish = polish;
    if (price) {
      const [min, max] = price.split('-').map(Number);
      if (max) {
        filter.price = { $gte: min, $lte: max };
      } else {
        filter.price = { $gte: min };
      }
    }
    
    const data = await Diamond.find(filter).sort({ createdAt: -1 });
    res.json(data);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server error");
  }
});

// GET SINGLE DIAMOND
router.get("/:id", auth, async (req, res) => {
  try {
    const diamond = await Diamond.findById(req.params.id);
    if (!diamond) {
      return res.status(404).json({ msg: "Diamond not found" });
    }
    res.json(diamond);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server error");
  }
});

// UPDATE
router.put("/:id", auth, async (req, res) => {
  const { cut, carat, color, clarity, price, shape, polish, kapan, series_no } = req.body;
  const d = await Diamond.findByIdAndUpdate(
    req.params.id,
    {
      cut,
      carat,
      color,
      clarity,
      price,
      shape,
      polish,
      kapan,
      series_no,
    },
    { new: true }
  );
  await sendDiamondUpdatedNotification(d);
  res.json(d);
});

// DELETE
router.delete("/:id", auth, async (req, res) => {
  const diamond = await Diamond.findById(req.params.id);
  await Diamond.findByIdAndDelete(req.params.id);
  await sendDiamondDeletedNotification(diamond);
  res.json({ msg: "Deleted" });
});

module.exports = router;
