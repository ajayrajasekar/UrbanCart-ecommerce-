const Order = require("../models/Order");
const Product = require("../models/Product");
const User = require("../models/User");

// @desc    Get high-level dashboard stats for the admin panel
// @route   GET /api/admin/stats
const getDashboardStats = async (req, res, next) => {
  try {
    const [totalOrders, totalProducts, totalUsers, orders] = await Promise.all([
      Order.countDocuments(),
      Product.countDocuments(),
      User.countDocuments(),
      Order.find({}).sort({ createdAt: -1 }).limit(5).populate("user", "name email"),
    ]);

    const revenueAgg = await Order.aggregate([{ $group: { _id: null, total: { $sum: "$totalPrice" } } }]);
    const totalRevenue = revenueAgg[0]?.total || 0;

    const lowStockProducts = await Product.find({ stock: { $lte: 5 }, hasSizes: false })
      .select("name stock category")
      .limit(10);

    const statusBreakdown = await Order.aggregate([
      { $group: { _id: "$status", count: { $sum: 1 } } },
    ]);

    res.json({
      totalOrders,
      totalProducts,
      totalUsers,
      totalRevenue,
      recentOrders: orders,
      lowStockProducts,
      statusBreakdown,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getDashboardStats };
