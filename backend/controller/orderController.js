const { validationResult } = require("express-validator");
const Order = require("../models/order");
const Customer = require("../models/customer");
const Product = require("../models/product");
const Payment = require("../models/payment");
const order = require("../models/order");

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

    let { customer, item, notes = null } = req.body;

    const customerDoc = await Customer.findOne({
      email: customer?.email,
      name: customer?.name,
    });

    if (customerDoc) {
      customer = customerDoc;
    }

    if (!customerDoc) {
      customer = await Customer.create(customer);
    }

    // item
    const productDoc = await Product.findById(item?.productId);
    item.totalPrice = item.quantity * item.variant.price;
    item.mainImage = productDoc.mainImage.imageUrl;

    // orderID for user
    const today = new Date();
    const datePart = today.toISOString().slice(0, 10).replace(/-/g, "");
    const totalOrders = await Order.countDocuments();

    const orderId = `ORD-${datePart}-${totalOrders + 1}`;

    const orderDoc = await Order.create({
      orderId,
      customerId: customer._id,
      item,
      totalAmount: item.totalPrice,
      discount: productDoc.discount,
      finalAmount:
        productDoc.discount && productDoc.discount > 0
          ? item.totalPrice - (item.totalPrice * productDoc.discount) / 100
          : item.totalPrice,
      notes,
    });

    const paymentDoc = await Payment.create({
      customerId: customer._id,
      orderId: orderDoc._id,
      amount: orderDoc.finalAmount,
    });

    orderDoc.paymentId = paymentDoc._id;
    await orderDoc.save();

    customer.orders.push(orderDoc._id);
    await Customer.create(customer);

    res.status(201).json({
      message: "order created successfully",
      orderId: orderDoc._id,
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

    const orders = await Order.find()
      .populate({
        path: "customerId",
        select: "name email phone shippingAddress",
      })
      .populate({
        path: "item.productId",
        select: "name flavor ",
      })
      .populate({
        path: "paymentId",
        select: "status",
      })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const totalOrders = await Order.countDocuments();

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

    // 🔍 If it looks like an Order ID (starts with ORD or has digits/dashes)
    let filter = {};
    if (/^ORD[-\d]+$/i.test(searchText)) {
      // ✅ Search by orderId
      filter = { orderId: { $regex: searchText, $options: "i" } };
    } else {
      // ✅ Otherwise, assume it's a customer name
      const matchedCustomers = await Customer.find({
        name: { $regex: searchText, $options: "i" },
      }).select("_id");

      if (!matchedCustomers.length) {
        return res
          .status(404)
          .json({ message: "No matching customers found." });
      }

      filter = { customerId: { $in: matchedCustomers.map((c) => c._id) } };
    }

    // 🔄 Fetch matching orders
    const orders = await Order.find(filter)
      .populate("customerId", "name email phone")
      .sort({ createdAt: -1 });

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
