const User = require("../models/User");

// @desc    Get logged-in user's wishlist (populated with product data)
// @route   GET /api/wishlist
const getWishlist = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id).populate("wishlist");
    res.json(user.wishlist);
  } catch (error) {
    next(error);
  }
};

// @desc    Add a product to the wishlist
// @route   POST /api/wishlist/:productId
const addToWishlist = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    const { productId } = req.params;

    if (!user.wishlist.includes(productId)) {
      user.wishlist.push(productId);
      await user.save();
    }

    res.json({ wishlist: user.wishlist });
  } catch (error) {
    next(error);
  }
};

// @desc    Remove a product from the wishlist
// @route   DELETE /api/wishlist/:productId
const removeFromWishlist = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    user.wishlist = user.wishlist.filter((id) => id.toString() !== req.params.productId);
    await user.save();
    res.json({ wishlist: user.wishlist });
  } catch (error) {
    next(error);
  }
};

module.exports = { getWishlist, addToWishlist, removeFromWishlist };
