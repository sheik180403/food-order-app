import React, { useState } from "react";

const OrderStatusSelector = ({ order, onStatusUpdate }) => {
  const [selectedStatus, setSelectedStatus] = useState(
    order?.status || "pending"
  );
  const [statusHistory, setStatusHistory] = useState([
    { status: "delivered", timestamp: "Today, 10:30 AM" },
    { status: "shipped", timestamp: "Yesterday, 3:15 PM" },
    { status: "processing", timestamp: "2 days ago" },
  ]);

  const statusOptions = [
    { value: "pending", label: "Pending", icon: "fa-clock" },
    { value: "processing", label: "Processing", icon: "fa-cog" },
    { value: "shipped", label: "Shipped", icon: "fa-shipping-fast" },
    { value: "delivered", label: "Delivered", icon: "fa-check-circle" },
    { value: "cancelled", label: "Cancelled", icon: "fa-times-circle" },
    { value: "refunded", label: "Refunded", icon: "fa-undo" },
  ];

  const getStatusColor = (status) => {
    const colors = {
      pending: "bg-yellow-100 text-yellow-800 border-yellow-200",
      processing: "bg-blue-100 text-blue-800 border-blue-200",
      shipped: "bg-green-100 text-green-800 border-green-200",
      delivered: "bg-emerald-100 text-emerald-800 border-emerald-200",
      cancelled: "bg-red-100 text-red-800 border-red-200",
      refunded: "bg-purple-100 text-purple-800 border-purple-200",
    };
    return colors[status] || colors.pending;
  };

  const getStatusDotColor = (status) => {
    const colors = {
      pending: "bg-yellow-500",
      processing: "bg-blue-500",
      shipped: "bg-green-500",
      delivered: "bg-emerald-500",
      cancelled: "bg-red-500",
      refunded: "bg-purple-500",
    };
    return colors[status] || colors.pending;
  };

  const handleStatusChange = (newStatus) => {
    setSelectedStatus(newStatus);

    // Add to status history
    const timestamp = new Date().toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });

    setStatusHistory((prev) => [
      { status: newStatus, timestamp: `Just now (${timestamp})` },
      ...prev,
    ]);

    // Call parent callback if provided
    if (onStatusUpdate) {
      onStatusUpdate(newStatus);
    }
  };

  const handleUpdateStatus = () => {
    // Simulate API call
    console.log(`Updating status to: ${selectedStatus}`);

    // Show success message (in real app, you might use a toast notification)
    alert(
      `Order status updated to: ${
        statusOptions.find((s) => s.value === selectedStatus)?.label
      }`
    );
  };

  const currentStatus = statusOptions.find((s) => s.value === selectedStatus);

  return (
    <div className="bg-white rounded-xl shadow-sm p-6 max-w-md w-full">
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900">Order Status</h3>
          <span className="text-sm text-gray-500">#{order?.id || "12345"}</span>
        </div>

        <div className="space-y-3">
          {/* Current Status Badge */}
          <div className="flex items-center space-x-3">
            <div
              className={`status-badge inline-flex items-center px-3 py-1 rounded-full border ${getStatusColor(
                selectedStatus
              )}`}
            >
              <i className={`fas ${currentStatus?.icon} mr-2 text-sm`}></i>
              <span className="text-sm font-medium">
                {currentStatus?.label}
              </span>
            </div>
            <p className="text-sm text-gray-600">Current status</p>
          </div>

          {/* Status Selector */}
          <div className="pt-2">
            <label
              htmlFor="status-select"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Update Status
            </label>
            <div className="relative">
              <select
                id="status-select"
                value={selectedStatus}
                onChange={(e) => handleStatusChange(e.target.value)}
                className="status-select w-full px-4 py-3 text-sm font-medium rounded-lg border border-gray-300 bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 appearance-none"
                style={{
                  backgroundImage:
                    "url(\"data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='m6 8 4 4 4-4'/%3e%3c/svg%3e\")",
                  backgroundPosition: "right 0.75rem center",
                  backgroundRepeat: "no-repeat",
                  backgroundSize: "1.5em 1.5em",
                  paddingRight: "2.5rem",
                }}
              >
                {statusOptions.map((status) => (
                  <option key={status.value} value={status.value}>
                    {status.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Update Button */}
          <div className="pt-4">
            <button
              onClick={handleUpdateStatus}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              Update Status
            </button>
          </div>
        </div>

        {/* Status History */}
        <div className="pt-4 border-t border-gray-200">
          <h4 className="text-sm font-medium text-gray-700 mb-3">
            Status History
          </h4>
          <div className="space-y-2">
            {statusHistory.map((historyItem, index) => {
              const statusInfo = statusOptions.find(
                (s) => s.value === historyItem.status
              );
              return (
                <div key={index} className="flex items-center text-sm">
                  <div
                    className={`w-2 h-2 rounded-full ${getStatusDotColor(
                      historyItem.status
                    )} mr-3`}
                  ></div>
                  <div className="flex-1">
                    <span className="font-medium text-gray-900">
                      {statusInfo?.label}
                    </span>
                    <span className="text-gray-500 ml-2">
                      - {historyItem.timestamp}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

// Example usage with default props
OrderStatusSelector.defaultProp = {
  order: {
    id: "12345",
    status: "pending",
  },
};

export default OrderStatusSelector;
