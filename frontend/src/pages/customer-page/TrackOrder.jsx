import React, { useEffect, useState } from "react";
import { Check, Search, Truck, Gift, Clock } from "lucide-react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import axios from "axios";
const BASE_URL = import.meta.env.VITE_BACKEND_URL;

const steps = [
  { key: "in-progress", label: "Order Confirmed", icon: Check },
  { key: "preparing", label: "In Production", icon: Search },
  { key: "ready", label: "Quality Check", icon: Clock },
  { key: "out-for-delivery", label: "Out for Delivery", icon: Truck },
  { key: "delivered", label: "Delivered", icon: Gift },
];

const TrackOrder = () => {
  // const { orderId } = useParams();
  const [search] = useSearchParams();
  const orderId = search.get("orderId");
  const [id, setId] = useState("");
  const [order, setOrder] = useState();
  const [err, seterr] = useState({
    error: false,
    msg: "",
  });

  const navigate = useNavigate();
  const fetchOrder = async () => {
    if (!orderId && !id) {
      return;
    }
    try {
      const res = await axios.get(
        `${BASE_URL}orders/trackOrder/${orderId || id}`
      );
      setOrder(res.data.order);
    } catch (error) {
      seterr({
        error: true,
        msg: error.response?.data?.message || error.message,
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    fetchOrder();
  };

  // console.log(orderId);

  useEffect(() => {
    fetchOrder();
  }, [orderId]);
  if (!order)
    return (
      <div className="min-h-[calc(100vh-250px)]  flex flex-col items-center justify-center px-4">
        {/* Top Icon */}
        <div className="w-16 h-16 rounded-full bg-[#fdeee1] flex items-center justify-center mb-6">
          <Search className="w-8 h-8 text-[#d68024]" />
        </div>

        {/* Title */}
        <h1 className="text-2xl font-bold text-gray-900 mb-2 text-center">
          Track Your Order
        </h1>
        <p className="text-gray-500 text-center mb-8">
          Enter your order number to see real-time updates
        </p>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-white shadow-md rounded-xl px-6 py-8 w-full max-w-sm border border-[#f3e4d9]"
        >
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Order Number
          </label>
          <input
            type="text"
            value={id}
            onChange={(e) => setId(e.target.value)}
            placeholder="Enter your order number (e.g., #SD-2024-1127)"
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-[#d68024] focus:outline-none mb-1"
          />
          {err.error && (
            <p className="text-red-500 text-sm mb-1">Incorrect Order ID</p>
          )}
          <button
            // type="submit"
            className="w-full bg-[#6b3b16] mt-3 hover:bg-[#5a2f11] text-white font-semibold py-2 rounded-lg flex items-center justify-center gap-2 transition-all"
          >
            <Search className="w-4 h-4" /> Track Order
          </button>

          <p className="text-center text-sm text-gray-500 mt-4">
            Don’t have your order number?{" "}
            <a href="#" className="text-[#d68024] hover:underline">
              Contact Support
            </a>
          </p>
        </form>
      </div>
    );

  const currentStep = steps.findIndex((s) => s.key === order.status);

  return (
    <div className="min-h-screen bg-[#fef6ef] py-10 px-4 flex justify-center">
      <div className="max-w-5xl w-full">
        {/* Header */}
        <h1 className="text-3xl font-bold text-gray-800 mb-1">
          Order Tracking
        </h1>
        <p className="text-gray-500 mb-8">
          Track your custom cake order progress
        </p>

        {/* Progress Bar */}
        <div className="bg-white rounded-2xl shadow-sm p-8 mb-8 border border-[#f3e4d9]">
          <h2 className="text-lg font-semibold text-gray-800 mb-6">
            Order Progress
          </h2>
          <div className="flex items-center justify-between relative">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isActive = index <= currentStep;
              const isCompleted = index < currentStep;

              return (
                <div
                  key={step.key}
                  className="flex flex-col items-center text-center flex-1 relative"
                >
                  {/* Connector Line */}
                  {index !== 0 && (
                    <div
                      className={`absolute top-5 -left-1/2 w-full h-[3px] ${
                        isCompleted || isActive ? "bg-[#d68024]" : "bg-gray-300"
                      }`}
                    ></div>
                  )}

                  {/* Step Circle */}
                  <div
                    className={`w-12 h-12 z-10 flex items-center justify-center rounded-full border-4 transition-all ${
                      isCompleted
                        ? "bg-green-500 border-green-500" // ✅ completed step
                        : isActive
                        ? "bg-[#d68024] border-[#d68024]" // 🟠 current step
                        : "bg-white border-gray-300" // ⚪ upcoming step
                    }`}
                  >
                    <Icon
                      className={`w-6 h-6 ${
                        isActive ? "text-white" : "text-gray-400"
                      }`}
                    />
                  </div>

                  <span
                    className={`mt-3 text-sm font-medium ${
                      isActive ? "text-[#5C3A1B]" : "text-gray-500"
                    }`}
                  >
                    {step.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Order Details */}
        <div className="bg-white rounded-2xl shadow-sm border border-[#f3e4d9] p-8">
          <div className="flex justify-between items-start flex-wrap mb-6">
            <div>
              <h2 className="text-lg font-semibold text-gray-800 mb-1">
                Order {order.orderId}
              </h2>
              <p className="text-gray-500 text-sm">
                Placed on {new Date(order.createdAt).toLocaleString()}
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-500">Estimated Delivery</p>
              <p className="text-[#8b4b09] font-semibold">
                {new Date(order.customer.deliveryAt).toDateString()},{" "}
                {order.customer.deliveryTime}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm">
            {/* Delivery Address */}
            <div>
              <h3 className="font-semibold text-gray-800 mb-2">
                Delivery Address
              </h3>
              <p className="text-gray-600">
                {order.customer.name}
                <br />
                {order.shippingAddress.house}, {order.shippingAddress.street}
                <br />
                {order.shippingAddress.city} - {order.shippingAddress.zipcode}
              </p>
            </div>

            {/* Order Details */}
            <div>
              <h3 className="font-semibold text-gray-800 mb-2">
                Order Details
              </h3>
              <p className="text-gray-600">
                {order.item.size} - {order.item.flavor}
                <br />
                {order.item.decoration}
                <br />
                Preference: {order.item.preference}
              </p>
            </div>

            {/* Payment */}
            <div>
              <h3 className="font-semibold text-gray-800 mb-2">Payment</h3>
              <p className="text-gray-600">
                Total: ${order.item.totalPrice}
                <br />
                Method: {order.paymentId.method}
                <br />
                Status:{" "}
                <span
                  className={`font-semibold ${
                    order.paymentId.status === "paid"
                      ? "text-green-600"
                      : "text-red-600"
                  }`}
                >
                  {order.paymentId.status}
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* Return Home */}
        <div className="flex justify-center mt-8">
          <button
            onClick={() => navigate("/")}
            className="bg-[#6b3b16] hover:bg-[#5a2f11] text-white font-semibold py-2 px-6 rounded-md transition-all"
          >
            Return Home
          </button>
        </div>
      </div>
    </div>
  );
};

export default TrackOrder;
