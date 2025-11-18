import React, { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

export default function OrderConfirmation({ onTrackOrder, onOrderAnother }) {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const orderNumber = searchParams.get("orderNumber");
  const deliveryTime = searchParams.get("deliveryTime");
  const totalPaid = searchParams.get("totalPaid");
  // console.log(orderNumber);

  useEffect(() => {
    if (!orderNumber) {
      navigate("/");
    }
  }, [orderNumber, navigate]);

  return (
    <div className="flex flex-col items-center min-h-[calc(100vh-64px)] justify-center  bg-[#FFFDF8] p-4">
      <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-md text-center">
        {/* Checkmark Icon */}
        <div className="flex justify-center mb-4">
          <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-8 w-8 text-green-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={3}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
        </div>

        {/* Title */}
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          Order Confirmed!
        </h1>
        <p className="text-gray-600 mb-6">
          Thank you for your order. We're excited to create your perfect cake!
        </p>

        {/* Order Info Card */}
        <div className="bg-gray-50 rounded-lg p-4 mb-6 text-left">
          <div className="flex justify-between mb-2">
            <span className="font-medium text-gray-700">Order Number:</span>
            <span className="font-semibold text-gray-900">{orderNumber}</span>
          </div>
          <div className="flex justify-between mb-2">
            <span className="font-medium text-gray-700">
              Estimated Delivery:
            </span>
            <span className="font-semibold text-gray-900">{deliveryTime}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-medium text-gray-700">Total Paid:</span>
            <span className="font-semibold text-blue-600">{`$${totalPaid}`}</span>
          </div>
        </div>

        {/* Buttons */}
        <button
          onClick={() => navigate(`/trackOrder?orderId=${orderNumber}`)}
          className="w-full bg-orange-700 hover:bg-orange-800 text-white py-3 rounded-lg mb-3 font-medium transition"
        >
          Track Your Order
        </button>
        <button
          onClick={() => navigate("/")}
          className="w-full border border-gray-300 hover:bg-gray-100 py-3 rounded-lg font-medium transition"
        >
          Order Another Cake
        </button>
      </div>
    </div>
  );
}
