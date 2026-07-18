const express = require("express");
const router = express.Router();
const {
  addToCart,
  removeFromCart,
  viewCart,
} = require("../controllers/cartController");

router.post("/add", addToCart);
router.delete("/remove/:id", removeFromCart);
router.get("/:userId", viewCart);

module.exports = router;