import { useState } from "react";
import OrderUpdate from "../../features/orders-feat/OrderUpdate";

export default function OrderDetails({ order, onClose }) {
  const statusOptions = [
    "Pending",
    "Confirmed",
    "In Progress",
    "Delivered",
    "Cancelled",
  ];

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case "pending":
        return "bg-yellow-100 text-yellow-700";
      case "confirmed":
        return "bg-blue-100 text-blue-700";
      case "in progress":
        return "bg-purple-100 text-purple-700";
      case "delivered":
        return "bg-green-100 text-green-700";
      case "cancelled":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-5xl min-h-[90vh] relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full font-bold text-gray-500 hover:text-gray-800 hover:bg-gray-100 transition"
        >
          ✕
        </button>

        {/* Header */}
        <div className="px-10 pt-8 pb-6 border-b">
          <h2 className="text-3xl font-semibold text-gray-900">
            Order Details
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Order ID: {order?.orderId}
          </p>
          <p className="text-sm text-gray-500">
            Created: {new Date(order?.createdAt).toLocaleString()}
          </p>
        </div>

        {/* Content */}
        <div className="px-10 py-8 space-y-8 text-gray-800">
          {/* Customer & Delivery Address */}
          <div className="grid md:grid-cols-2  gap-8">
            <div className="space-y-2  p-5 rounded-3xl bg-gray-100">
              <h3 className="font-medium text-gray-900 text-lg">Customer</h3>
              <p>
                <span className="font-semibold">Name:</span>{" "}
                {order?.customer?.name}
              </p>
              <p>
                <span className="font-semibold">Phone:</span>{" "}
                {order?.customer?.phone}
              </p>
              <p>
                <span className="font-semibold">Email:</span>{" "}
                {order?.customer?.email}
              </p>
              <p>
                <span className="font-semibold">Delivery Date:</span>{" "}
                {order?.customer?.deliveryAt}
              </p>
              <p>
                <span className="font-semibold">Delivery Time:</span>{" "}
                {order?.customer?.deliveryTime}
              </p>
            </div>

            <div className="space-y-2 p-5 rounded-3xl bg-gray-100">
              <h3 className="font-medium text-gray-900 text-lg">
                Delivery Address
              </h3>
              <p>
                {order?.shippingAddress?.house},{" "}
                {order?.shippingAddress?.street}
              </p>
              <p>
                {order?.shippingAddress?.city} -{" "}
                {order?.shippingAddress?.zipcode}
              </p>
              <p>{order?.shippingAddress?.country}</p>
            </div>
          </div>

          {/* Cake & Payment */}
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-2 p-5 rounded-3xl bg-gray-100">
              <h3 className="font-medium text-gray-900 text-lg">
                Cake Details
              </h3>
              <p>
                <span className="font-semibold">Size:</span> {order?.item?.size}
              </p>
              <p>
                <span className="font-semibold">Flavor:</span>{" "}
                {order?.item?.flavor}
              </p>
              <p>
                <span className="font-semibold">Preference:</span>{" "}
                {order?.item?.preference}
              </p>
              <p>
                <span className="font-semibold">Decoration:</span>{" "}
                {order?.item?.decoration}
              </p>
            </div>

            <div className="space-y-2 p-5 rounded-3xl bg-gray-100">
              <h3 className="font-medium text-gray-900 text-lg">Payment</h3>
              <p>
                <span className="font-semibold">Payment ID:</span>{" "}
                {order?.paymentId}
              </p>
              <p>
                <span className="font-semibold">Total:</span>{" "}
                {order?.item?.totalPrice || order?.payment?.total}
              </p>
            </div>
          </div>

          {/* Status */}
          <div className="space-y-2">
            <h3 className="text-lg font-medium text-gray-900">Status</h3>
            <select
              value={order?.status || ""}
              onChange={(e) => handleStatusChange(e.target.value)}
              className="px-4 py-2 border rounded-md text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {statusOptions.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
      {/* <OrderUpdate /> */}
    </div>
  );
}
