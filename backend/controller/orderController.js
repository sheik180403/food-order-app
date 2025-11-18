const { validationResult } = require("express-validator");
const Order = require("../models/order");
const Payment = require("../models/payment");
const Customize = require("../models/customize");
const Stripe = require("stripe");
const { sendEmail } = require("../config/mailer");
const order = require("../models/order");
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

exports.getOrderStats = async (req, res, next) => {
  try {
    const stats = await Order.aggregate([
      {
        $group: {
          _id: null,
          totalOrders: { $sum: 1 },
          deliveredOrders: {
            $sum: { $cond: [{ $eq: ["$status", "delivered"] }, 1, 0] },
          },
          inProgressOrders: {
            $sum: { $cond: [{ $eq: ["$status", "in-progress"] }, 1, 0] },
          },
          cancelledOrders: {
            $sum: { $cond: [{ $eq: ["$status", "cancelled"] }, 1, 0] },
          },
        },
      },
    ]);

    const totalRevenues = await Payment.aggregate([
      { $match: { status: "paid" } },
      {
        $group: {
          _id: null,
          totalRevenue: { $sum: "$amount" },
          totalPayments: { $sum: 1 },
        },
      },
    ]);

    // ✅ Safely extract both
    const data = stats[0] || {
      totalOrders: 0,
      deliveredOrders: 0,
      inProgressOrders: 0,
      cancelledOrders: 0,
    };

    data.totalRevenue = totalRevenues[0]?.totalRevenue || 0;
    data.totalPayments = totalRevenues[0]?.totalPayments || 0;

    delete data._id;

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
      // const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, "0");
      const day = String(date.getDate()).padStart(2, "0");
      return `${month}${day}`;
    }

    const totalOrders = await Order.countDocuments();
    const orderId = `ORD-${getFormattedDate()}-${totalOrders + 1}`;
    const customize = await Customize.findOne();

    function calculateTotal(customizeDoc, selections) {
      let total = 0;
      const sizeObj = customizeDoc.sizes.find(
        (s) => s.size.toLowerCase() === selections.size.toLowerCase()
      );
      if (!sizeObj) throw new Error(`Invalid size: "${selections.size}"`);
      total += sizeObj.price;

      const flavorObj = customizeDoc.flavors.find(
        (f) => f.flavor.toLowerCase() === selections.flavor.toLowerCase()
      );
      if (!flavorObj) throw new Error(`Invalid flavor: "${selections.flavor}"`);
      total += flavorObj.price;

      const decoObj = customizeDoc.decorations.find(
        (d) =>
          d.decoration.toLowerCase() === selections.decoration.toLowerCase()
      );
      if (!decoObj)
        throw new Error(`Invalid decoration: "${selections.decoration}"`);
      total += decoObj.price;

      const prefObj = customizeDoc.preferences.find(
        (p) =>
          p.preference.toLowerCase() === selections.preference.toLowerCase()
      );
      if (!prefObj)
        throw new Error(`Invalid preference: "${selections.preference}"`);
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

    // ✅ Create Order & Payment in DB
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

    // ✅ Create Stripe Checkout Session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      mode: "payment",
      line_items: [
        {
          price_data: {
            currency: "usd", // or "inr" if India
            product_data: {
              name: `${item.size} Cake - ${item.flavor}`,
              description: `${item.decoration}, ${item.preference}`,
            },
            unit_amount: totalAmount * 100, // Stripe expects amount in cents
          },
          quantity: 1,
        },
      ],
      success_url: `${
        process.env.BASE_URL
      }/confirm?orderNumber=${encodeURIComponent(
        order.orderId
      )}&deliveryTime=${order.customer.deliveryAt.toLocaleDateString()}&totalPaid=${
        payment.amount
      }`,
      cancel_url: `${process.env.BASE_URL}/cancel`,
      metadata: {
        paymentId: payment._id.toString(),
        email: order.customer.email,
        orderId: order.orderId.toString(),
      },
    });

    res.status(201).json({
      message: "order created successfully",
      orderId: order._id,
      url: session.url, // frontend will redirect to this URL
    });
  } catch (error) {
    next(error);
  }
};

exports.trackOrder = async (req, res, next) => {
  try {
    const id = req.params.id;

    let order = await Order.findOne({ orderId: id }).populate("paymentId");
    if (!order) {
      throw new Error("Incorrect Order ID");
      return;
    }

    order = order?.toObject();

    delete order?.customer?.email;
    delete order?.customer?.phone;

    res.json({
      message: "successfully fetched",
      order,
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
      "in-progress",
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

    const html = `
<body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f7f2ed;">

    <!-- Main Container -->
    <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #f7f2ed;">
        <tr>
            <td align="center">

                <!-- Email Content -->
                <table width="600" cellpadding="0" cellspacing="0" border="0" style="
                    background-color: #ffffff;
                    margin: 20px auto;
                    border-radius: 12px;
                    box-shadow: 0 4px 20px rgba(0,0,0,0.12);
                ">

                    <!-- Header -->
                    <tr>
                        <td style="
                            background: linear-gradient(135deg, #d68024 0%, #b5926d 100%);
                            padding: 35px 20px;
                            text-align: center;
                            border-radius: 12px 12px 0 0;
                        ">
                            <h1 style="color: #fff; margin: 0; font-size: 30px; letter-spacing: 1px;">
                                CakeBuilder
                            </h1>
                            <p style="color: #fff; margin: 10px 0 0; font-size: 18px;">
                                Order Status Update
                            </p>
                        </td>
                    </tr>

                    <!-- Message -->
                    <tr>
                        <td style="padding: 30px 40px 20px;">
                            <h2 style="color: #5C3A1B; margin: 0 0 10px; font-size: 22px;">
                                Your Order Status Has Changed
                            </h2>
                            <p style="color: #6B4B2A; margin: 0; line-height: 1.6; font-size: 16px;">
                                We're happy to inform you that the status of your order has been updated.  
                                You can find the latest details below.
                            </p>
                        </td>
                    </tr>

                    <!-- Status Box -->
                    <tr>
                        <td style="padding: 0 40px 20px;">
                            <div style="
                                background-color: #fdf0e0;
                                border-left: 5px solid #A65C00;
                                padding: 20px;
                                border-radius: 5px;
                            ">
                                <p style="margin: 0; color: #6B4B2A; font-size: 14px;">Order ID:</p>
                                <p style="
                                    margin: 5px 0 10px;
                                    color: #5C3A1B;
                                    font-size: 20px;
                                    font-weight: bold;
                                ">${updatedOrder.orderId}</p>

                                <p style="margin: 0; color: #6B4B2A; font-size: 14px;">Current Status:</p>
                                <p style="
                                    margin: 5px 0 0;
                                    color: #A65C00;
                                    font-size: 22px;
                                    font-weight: bold;
                                    text-transform: capitalize;
                                ">${updatedOrder.status}</p>
                            </div>
                        </td>
                    </tr>

                    <!-- Track Button -->
                    <tr>
                        <td style="padding: 20px 40px;">
                            <a href="${process.env.BASE_URL}/trackOrder?orderId=${updatedOrder.orderId}" style="
                                display: inline-block;
                                background-color: #A65C00;
                                color: #fff;
                                text-decoration: none;
                                padding: 12px 25px;
                                border-radius: 6px;
                                font-weight: bold;
                                font-size: 16px;
                                box-shadow: 0 4px 10px rgba(0,0,0,0.12);
                            ">
                                Track Your Order
                            </a>
                        </td>
                    </tr>

                    <!-- Footer -->
                    <tr>
                        <td style="
                            background-color: #f7f0e6;
                            padding: 20px 40px;
                            text-align: center;
                            border-radius: 0 0 12px 12px;
                        ">
                            <p style="color: #A1846F; margin: 0; font-size: 14px;">&copy; 2023 CakeBuilder. All rights reserved.</p>
                            <p style="color: #A1846F; margin: 5px 0 0; font-size: 12px;">
                                123 Sweet Street, Confectionery City, CC 12345
                            </p>
                        </td>
                    </tr>

                </table>

            </td>
        </tr>
    </table>

</body>
`;
    const subject = `[CakeBuilder] Your Order Status Has Been Updated`;

    await sendEmail(updatedOrder.customer.email, subject, html);

    res.status(200).json({
      message: "Order status updated successfully",
      data: updatedOrder,
    });
  } catch (error) {
    next(error);
  }
};

exports.stripeWebhook = async (req, res) => {
  const sig = req.headers["stripe-signature"];
  let event;

  try {
    event = stripe.webhooks.constructEvent(
      req.body, // raw body, not parsed JSON
      sig,
      process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch (err) {
    console.error("❌ Webhook signature verification failed:", err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  // ✅ Handle successful payment
  if (event.type === "checkout.session.completed") {
    const session = event.data.object;
    const paymentId = session.metadata.paymentId; // 👈 you used this in your metadata

    console.log("✅ Checkout completed for paymentId:", paymentId);

    try {
      // Find the Payment document first
      const payment = await Payment.findById(paymentId);

      if (payment.status === "paid") {
        console.log("⚠️ Payment already processed for:", paymentId);
        return res.json({ received: true });
      }

      if (payment) {
        payment.status = "paid";
        await payment.save();
      } else {
        console.warn("⚠️ Payment not found for ID:", paymentId);
      }

      const email = session.metadata.email;
      const orderId = session.metadata.orderId;

      const subject = `[CakeBuilder] Your Sweet Order ${orderId} is On Its Way!`;
      const html = `<body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f7f2ed;">

    <!-- Main Container -->
    <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #f7f2ed;">
        <tr>
            <td align="center">
                <!-- Email Content -->
                <table width="600" cellpadding="0" cellspacing="0" border="0" style="background-color: #ffffff; margin: 20px auto; border-radius: 12px; box-shadow: 0 4px 20px rgba(0,0,0,0.12);">

                    <!-- Header -->
                    <tr>
                        <td style="background: linear-gradient(135deg, #d68024 0%, #b5926d 100%); padding: 35px 20px; text-align: center; border-radius: 12px 12px 0 0; font-family: 'Trebuchet MS', sans-serif;">
                            <h1 style="color: #fff; margin: 0; font-size: 30px; letter-spacing: 1px;">CakeBuilder</h1>
                            <p style="color: #fff; margin: 10px 0 0; font-size: 18px; font-weight: normal;">Your Order is Confirmed!</p>
                        </td>
                    </tr>

                    <!-- Thank You Section -->
                    <tr>
                        <td style="padding: 30px 40px 20px;">
                            <h2 style="color: #5C3A1B; margin: 0 0 10px; font-size: 22px;">Thank You For Your Order!</h2>
                            <p style="color: #6B4B2A; margin: 0; line-height: 1.6; font-size: 16px;">We're excited to let you know that we've received your order and are preparing it for you.</p>
                        </td>
                    </tr>

                    <!-- Order ID Section -->
                    <tr>
                        <td style="padding: 0 40px 20px;">
                            <div style="background-color: #fdf0e0; border-left: 5px solid #A65C00; padding: 15px 20px; border-radius: 5px;">
                                <p style="margin: 0; color: #6B4B2A; font-size: 14px;">Your Order ID:</p>
                                <p style="margin: 5px 0 0; color: #5C3A1B; font-size: 20px; font-weight: bold;">${orderId}</p>
                            </div>
                        </td>
                    </tr>

                    <!-- Order Tracker Section -->
                    <tr>
                        <td style="padding: 20px 40px;">
                            <h3 style="color: #5C3A1B; margin: 0 0 15px; font-size: 18px;">Track Your Order</h3>
                            <p style="color: #6B4B2A; margin: 0 0 20px; line-height: 1.6; font-size: 16px;">Want to know the status of your order? Use the link below to track its progress in real-time.</p>
                            <a href="${process.env.BASE_URL}/orderTracker?orderId=${orderId}" style="display: inline-block; background-color: #A65C00; color: #fff; text-decoration: none; padding: 12px 25px; border-radius: 6px; font-weight: bold; font-size: 16px; box-shadow: 0 4px 10px rgba(0,0,0,0.12);">Track Your Order</a>
                        </td>
                    </tr>

                    <!-- Help Section -->
                    <tr>
                        <td style="padding: 20px 40px 30px;">
                            <h3 style="color: #5C3A1B; margin: 0 0 15px; font-size: 18px;">Need Help?</h3>
                            <p style="color: #6B4B2A; margin: 0 0 10px; line-height: 1.6; font-size: 16px;">Our customer service team is here to help with any questions you may have.</p>
                            <div style="background-color: #fdf0e0; border: 1px solid #A65C00; padding: 15px; border-radius: 5px; text-align: center;">
                                <p style="margin: 0; color: #5C3A1B; font-size: 16px; font-weight: bold;">Call Us: <a href="tel:${process.env.CONTACT_NUMBER}" style="color: #A65C00; text-decoration: none;">${process.env.contact_number}</a></p>
                                <p style="margin: 5px 0 0; color: #6B4B2A; font-size: 14px;">Monday - Friday: 9AM - 6PM | Saturday: 10AM - 4PM</p>
                            </div>
                        </td>
                    </tr>

                    <!-- Footer -->
                    <tr>
                        <td style="background-color: #f7f0e6; padding: 20px 40px; text-align: center; border-radius: 0 0 12px 12px;">
                            <p style="color: #A1846F; margin: 0; font-size: 14px;">&copy; 2023 CakeBuilder. All rights reserved.</p>
                            <p style="color: #A1846F; margin: 5px 0 0; font-size: 12px;">123 Sweet Street, Confectionery City, CC 12345</p>
                        </td>
                    </tr>

                </table>
            </td>
        </tr>
    </table>

</body>`;

      await sendEmail(email, subject, html);
    } catch (err) {
      console.error("❌ Error updating order/payment:", err);
    }
  }

  // Stripe expects a 200 response immediately
  res.json({ received: true });
};
