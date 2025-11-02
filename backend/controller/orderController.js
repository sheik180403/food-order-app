const Order = require("../models/order");

exports.getOrderStats = async (req, res, next) => {
  try {
    const stats = await Order.aggregate([
      {
        $group: {
          _id: null, // group all documents together

          // total number of orders
          totalOrders: { $sum: 1 },

          // count of completed orders
          completedOrders: {
            $sum: { $cond: [{ $eq: ["$status", "completed"] }, 1, 0] },
          },

          // count of pending orders
          pendingOrders: {
            $sum: { $cond: [{ $eq: ["$status", "pending"] }, 1, 0] },
          },

          // total revenue from completed orders
          totalRevenue: {
            $sum: {
              $cond: [{ $eq: ["$status", "completed"] }, "$totalAmount", 0],
            },
          },
        },
      },
    ]);

    // return single object instead of array
    res.json(
      stats[0] || {
        totalOrders: 0,
        completedOrders: 0,
        pendingOrders: 0,
        totalRevenue: 0,
      }
    );
  } catch (error) {
    next(error);
  }
};
