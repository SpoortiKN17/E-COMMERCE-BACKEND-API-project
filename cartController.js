const User = require("../models/User");
const Product = require("../models/Product");

// Add To Cart
const addToCart = async (req, res) => {
  try {
    const { userId, productId } = req.body;

    const user = await User.findById(userId);
    const product = await Product.findById(productId);

    if (!user || !product) {
      return res.status(404).json({
        message: "User or Product Not Found",
      });
    }

    user.cart.push(productId);

    await user.save();

    res.json({
      message: "Product Added To Cart",
      cart: user.cart,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// View Cart
const viewCart = async (req, res) => {
  try {
    const user = await User.findById(req.params.userId).populate("cart");

    if (!user) {
      return res.status(404).json({
        message: "User Not Found",
      });
    }

    res.json(user.cart);
  } catch (error) {
    res.status(500).json({
      message: "error.message",
    });
  }
};

// Remove From Cart
const removeFromCart = async (req, res) => {
  try {
    const { userId, productId } = req.body;

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        message: "User Not Found",
      });
    }

    user.cart = user.cart.filter(
      (item) => item.toString() !== productId
    );

    await user.save();

    res.json({
      message: "Product Removed From Cart",
      cart: user.cart,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  addToCart,
  viewCart,
  removeFromCart,
};