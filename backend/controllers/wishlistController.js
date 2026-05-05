const Wishlist = require("../models/Wishlist");

// @desc    Add product to wishlist
// @route   POST /api/wishlist
// @access  Private
exports.addToWishlist = async (req, res) => {
  try {
    const { productId } = req.body;

    if (!productId) {
      return res.status(400).json({ success: false, message: "Product ID is required" });
    }

    // Check if already in wishlist
    const existing = await Wishlist.findOne({ user: req.user.id, product: productId });
    if (existing) {
      return res.status(400).json({ success: false, message: "Product already in wishlist" });
    }

    await Wishlist.create({ user: req.user.id, product: productId });

    res.status(201).json({ success: true, message: "Added to wishlist! ❤️" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get user wishlist
// @route   GET /api/wishlist
// @access  Private
exports.getWishlist = async (req, res) => {
  try {
    const wishlist = await Wishlist.find({ user: req.user.id }).populate("product");
    res.status(200).json({ success: true, wishlist });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Remove from wishlist
// @route   DELETE /api/wishlist/:id
// @access  Private
exports.removeFromWishlist = async (req, res) => {
  try {
    const wishlist = await Wishlist.findOne({ user: req.user.id, product: req.params.id });

    if (!wishlist) {
      return res.status(404).json({ success: false, message: "Product not found in wishlist" });
    }

    await wishlist.deleteOne();

    res.status(200).json({ success: true, message: "Removed from wishlist" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
