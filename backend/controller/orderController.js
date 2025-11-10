const { validationResult } = require("express-validator");
const Order = require("../models/order");
const Payment = require("../models/payment");
const Customize = require("../models/customize");

exports.getOrderStats = async (req, res, next) => {
  try {
    const stats = await Order.aggregate([
      // 1️⃣ Join with Payment collection

      // 3️⃣ Group all stats
      {
        $group: {
          _id: null,
          totalOrders: { $sum: 1 },
          deliveredOrders: {
            $sum: { $cond: [{ $eq: ["$status", "delivered"] }, 1, 0] },
          },
          pendingOrders: {
            $sum: { $cond: [{ $eq: ["$status", "pending"] }, 1, 0] },
          },
          cancelledOrders: {
            $sum: { $cond: [{ $eq: ["$status", "cancelled"] }, 1, 0] },
          },
        },
      },
    ]);

    const totalRevenues = await Payment.aggregate([
      {
        $match: { status: "paid" },
      },
      {
        $group: {
          _id: null,
          totalRevenue: { $sum: "$amount" },
          totalPayments: { $sum: 1 },
        },
      },
    ]);

    const data = stats[0];
    data.totalRevenue = totalRevenues[0]?.totalRevenue;
    delete data._id;
    // return single object instead of array
    res.json({
      message: "successfully fetched",
      data,
    });
  } catch (error) {
    next(error);
  }
};

exports.addOrder = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      const err = new Error("validation failed");
      err.statusCode = 422;
      err.message = "upload failed";
      err.data = errors.array().map((error) => ({
        value: error.value,
        msg: error.msg,
        path: error.path,
      }));
      throw err;
    }

    let { item, customer, shippingAddress } = req.body;
    const file = req.file;

    function getFormattedDate() {
      const date = new Date();
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, "0");
      const day = String(date.getDate()).padStart(2, "0");
      return `${year}${month}${day}`;
    }

    const totalOrders = await Order.countDocuments();

    const orderId = `ORD-${getFormattedDate()}-${totalOrders + 1}`;

    const customize = await Customize.findOne();

    function calculateTotal(customizeDoc, selections) {
      let total = 0;

      // 🧁 Size
      const sizeObj = customizeDoc.sizes.find(
        (s) => s.size.toLowerCase() === selections.size.toLowerCase()
      );
      if (!sizeObj) {
        throw new Error(`Invalid size: "${selections.size}" not found`);
      }
      total += sizeObj.price;

      // 🍫 Flavor
      const flavorObj = customizeDoc.flavors.find(
        (f) => f.flavor.toLowerCase() === selections.flavor.toLowerCase()
      );
      if (!flavorObj) {
        throw new Error(`Invalid flavor: "${selections.flavor}" not found`);
      }
      total += flavorObj.price;

      // 🎨 Decoration
      const decoObj = customizeDoc.decorations.find(
        (d) =>
          d.decoration.toLowerCase() === selections.decoration.toLowerCase()
      );
      if (!decoObj) {
        throw new Error(
          `Invalid decoration: "${selections.decoration}" not found`
        );
      }
      total += decoObj.price;

      // 🍰 Preference
      const prefObj = customizeDoc.preferences.find(
        (p) =>
          p.preference.toLowerCase() === selections.preference.toLowerCase()
      );
      if (!prefObj) {
        throw new Error(
          `Invalid preference: "${selections.preference}" not found`
        );
      }
      total += prefObj.price;

      return total;
    }

    const totalAmount = calculateTotal(customize, item);

    if (totalAmount != item.totalPrice) {
      throw new Error("Total amount is incorrect");
    }

    if (file) {
      const customizeImgage = {
        imageUrl: file.path,
        publicId: file.filename,
      };
      item.customizeImg = customizeImgage;
    }

    const order = await Order.create({
      orderId,
      item,
      customer,
      shippingAddress,
    });

    const payment = await Payment.create({
      orderId: order._id,
      amount: totalAmount,
    });

    order.paymentId = payment._id;

    await order.save();

    res.status(201).json({
      message: "order created successfully",
      orderId: order._id,
    });
  } catch (error) {
    next(error);
  }
};

exports.getOrder = async (req, res, next) => {
  try {
    const id = req.params.id;
    const orderDoc = await Order.findById(id);
    res.json({
      message: "order fetched successfully",
      order: orderDoc,
    });
  } catch (error) {
    next(error);
  }
};

exports.getAllOrders = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;
    const status = req.query.status; // 👈 read status from query

    // 🧾 Build query dynamically
    const query = {};
    if (status && status !== "all") {
      query.status = status;
    }

    // 🧠 Fetch filtered + paginated orders
    const orders = await Order.find(query)
      .populate({
        path: "paymentId",
        select: "status",
      })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    // 🧮 Count filtered total
    const totalOrders = await Order.countDocuments(query);

    res.status(200).json({
      success: true,
      totalOrders,
      currentPage: page,
      totalPages: Math.ceil(totalOrders / limit),
      data: orders,
    });
  } catch (err) {
    next(err);
  }
};

exports.searchOrders = async (req, res, next) => {
  try {
    const { query } = req.query;

    if (!query || !query.trim()) {
      return res.status(400).json({
        message: "Search query is required",
      });
    }

    const searchText = query.trim();
    let filter = {};

    // 🔍 If it looks like an Order ID (starts with ORD)
    if (/^ORD[-\d]+$/i.test(searchText)) {
      filter = { orderId: { $regex: searchText, $options: "i" } };
    } else {
      // 🔍 Otherwise, search in customer name/email/phone
      filter = {
        $or: [
          { "customer.name": { $regex: searchText, $options: "i" } },
          { "customer.email": { $regex: searchText, $options: "i" } },
          { "customer.phone": { $regex: searchText, $options: "i" } },
        ],
      };
    }

    // 🔄 Fetch matching orders
    const orders = await Order.find(filter).sort({ createdAt: -1 });

    if (!orders.length) {
      return res.status(404).json({ message: "No orders found." });
    }

    res.status(200).json({
      total: orders.length,
      data: orders,
    });
  } catch (error) {
    next(error);
  }
};

exports.updateOrderStatus = async (req, res, next) => {
  try {
    const { orderId } = req.params;
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({ message: "Status is required" });
    }

    // ✅ Validate allowed statuses
    const allowedStatuses = [
      "pending",
      "confirmed",
      "preparing",
      "out-for-delivery",
      "delivered",
      "cancelled",
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        message: `Invalid status. Allowed: ${allowedStatuses.join(", ")}`,
      });
    }

    // 🔄 Update order
    const updatedOrder = await Order.findOneAndUpdate(
      { _id: orderId },
      { status },
      { new: true }
    );

    if (!updatedOrder) {
      return res.status(404).json({ message: "Order not found" });
    }

    res.status(200).json({
      message: "Order status updated successfully",
      data: updatedOrder,
    });
  } catch (error) {
    next(error);
  }
};
