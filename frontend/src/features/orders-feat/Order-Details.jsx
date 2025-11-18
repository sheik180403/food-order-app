import { useEffect, useState } from "react";
import OrderUpdate from "../../features/orders-feat/OrderUpdate";
import axios from "axios";
import { useSelector } from "react-redux";
import { useTranslation } from "react-i18next";

const BASE_URL = import.meta.env.VITE_BACKEND_URL;

export default function OrderDetails({ orderid, reload, onClose }) {
  const [order, setOrder] = useState();
  const [changeStatus, setStatusChange] = useState();
  const direction = useSelector((state) => state.direction.direction);
  const { t, i18n } = useTranslation();

  // console.log(changeStatus, order?.status);

  // console.log(order.status);

  const updateStatus = async () => {
    try {
      const res = await axios.patch(
        `${BASE_URL}orders/updateOrder/${order._id}`,
        { status: changeStatus },
        { withCredentials: true }
      );

      setOrder(res.data.data);
      onClose();
    } catch (error) {}
  };

  useEffect(() => {
    if (order?.status != changeStatus) {
      updateStatus();
      reload();
      // console.log("update");
    }
  }, [changeStatus]);

  const fetchOrder = async () => {
    try {
      const res = await axios.get(`${BASE_URL}orders/getOrder/${orderid}`, {
        withCredentials: true,
      });
      // console.log(res.data);

      setOrder(res.data.order);
      // setStatusChange(res.data.status);
    } catch (err) {
      console.log(err);
    }
  };
  useEffect(() => {
    fetchOrder();
  }, [orderid]);

  useEffect(() => {
    if (order?.status) {
      setStatusChange(order.status);
    }
  }, [order]);

  const statusOptions = [
    "in-progress",
    "preparing",
    "out-for-delivery",
    "delivered",
    "cancelled",
  ];

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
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
    <div
      className={`fixed inset-0 ${direction} z-50 flex items-center justify-center bg-black/40 p-4 overflow-y-auto`}
    >
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-5xl min-h-[90vh] relative animate-fade-in">
        {/* Close Button */}
        {direction === "ltr" && (
          <button
            onClick={onClose}
            className="absolute top-4 right-4 cursor-pointer flex items-center justify-center h-7 w-7 rounded-full bg-red-600 text-white font-light hover:text-gray-800 transition"
          >
            ✕
          </button>
        )}

        {direction === "rtl" && (
          <button
            onClick={onClose}
            className="absolute top-4 left-4 cursor-pointer flex items-center justify-center h-7 w-7 rounded-full bg-red-600 text-white font-light hover:text-gray-800 transition"
          >
            ✕
          </button>
        )}

        {/* Header */}
        <div className="px-8 pt-8 pb-5 border-b border-gray-200 bg-gray-50 rounded-t-2xl">
          <h2 className="text-3xl font-bold text-gray-900">
            {t("Order_Details")}
          </h2>

          <div className="mt-2 space-y-0.5">
            <p className="text-sm text-gray-600">
              <span className="font-semibold">{t("Order_ID")}:</span>{" "}
              {order?.orderId}
            </p>
            <p className="text-sm text-gray-600">
              <span className="font-semibold">{t("Created")}:</span>{" "}
              {new Date(order?.createdAt).toLocaleString()}
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="px-8 py-8 space-y-8 text-gray-800">
          {/* Customer + Delivery Address */}
          <div className="grid md:grid-cols-2 gap-8">
            {/* Customer */}
            <div className="p-6 rounded-2xl bg-gray-50 border border-gray-100 shadow-sm">
              <h3 className="font-semibold text-lg text-gray-900 mb-3 flex items-center gap-2">
                👤 {t("Customer")}
              </h3>

              <div className="space-y-1.5 text-sm sm:text-base">
                <p>
                  <span className="font-medium">{t("Name")}:</span>{" "}
                  {order?.customer?.name}
                </p>
                <p>
                  <span className="font-medium">{t("Phone")}:</span>{" "}
                  {order?.customer?.phone}
                </p>
                <p>
                  <span className="font-medium">{t("Email")}:</span>{" "}
                  {order?.customer?.email}
                </p>
                <p>
                  <span className="font-medium">{t("Delivery_Date")}:</span>{" "}
                  {order?.customer?.deliveryAt}
                </p>
                <p>
                  <span className="font-medium">{t("Delivery_Time")}:</span>{" "}
                  {order?.customer?.deliveryTime}
                </p>
              </div>
            </div>

            {/* Delivery Address */}
            <div className="p-6 rounded-2xl bg-gray-50 border border-gray-100 shadow-sm">
              <h3 className="font-semibold text-lg text-gray-900 mb-3 flex items-center gap-2">
                📍 {t("Delivery_Address")}
              </h3>

              <div className="space-y-1.5 text-sm sm:text-base">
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
          </div>

          {/* Cake + Payment */}
          <div className="grid md:grid-cols-2 gap-8">
            {/* Cake Details */}
            <div className="p-6 rounded-2xl bg-gray-50 border border-gray-100 shadow-sm">
              <h3 className="font-semibold text-lg text-gray-900 mb-3 flex items-center gap-2">
                🍰 {t("Cake_Details")}
              </h3>

              <div className="space-y-1.5 text-sm sm:text-base">
                <p>
                  <span className="font-medium">{t("Size")}:</span>{" "}
                  {order?.item?.size}
                </p>
                <p>
                  <span className="font-medium">{t("Flavor")}:</span>{" "}
                  {order?.item?.flavor}
                </p>
                <p>
                  <span className="font-medium">{t("Preference")}:</span>{" "}
                  {order?.item?.preference}
                </p>
                <p>
                  <span className="font-medium">{t("Decoration")}:</span>{" "}
                  {order?.item?.decoration}
                </p>
              </div>
            </div>

            {/* Payment */}
            <div className="p-6 rounded-2xl bg-gray-50 border border-gray-100 shadow-sm">
              <h3 className="font-semibold text-lg text-gray-900 mb-3 flex items-center gap-2">
                💳 {t("Payment_Details")}
              </h3>

              <div className="space-y-1.5 text-sm sm:text-base">
                <p>
                  <span className="font-medium">{t("Payment_ID")}:</span>{" "}
                  {order?.paymentId}
                </p>
                <p>
                  <span className="font-medium">{t("Total")}:</span>{" "}
                  <span className="text-amber-800 font-bold">
                    $
                    {order?.item?.totalPrice?.toFixed(2) ||
                      order?.payment?.total?.toFixed(2) ||
                      "0.00"}
                  </span>
                </p>
              </div>
            </div>
          </div>

          {/* Status */}
          <div className="space-y-3">
            <h3 className="text-lg font-semibold text-gray-900">
              📦 {t("Order_Status")}
            </h3>

            <select
              value={changeStatus}
              onChange={(e) => setStatusChange(e.target.value)}
              className="px-4 py-2 cursor-pointer border min-w-[200px] border-gray-300 rounded-lg text-sm font-medium focus:ring-2 focus:ring-amber-800 focus:outline-none bg-white"
            >
              {statusOptions.map((status) => (
                <option key={status} value={status} className="cursor-pointer">
                  {t(status)}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}
