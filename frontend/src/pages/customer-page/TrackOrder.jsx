import { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";

export default function TrackOrder() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const paramOrderId = searchParams.get("orderId"); // from URL
  const [orderId, setOrderId] = useState(paramOrderId || "");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (paramOrderId) {
      setSubmitted(true); // auto-submit if param exists
    }
  }, [paramOrderId]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (orderId.trim()) {
      setSubmitted(true);
    }
  };

  if (!submitted) {
    // Show input form if no param
    return (
      <div className="flex flex-col items-center justify-center min-h-screen p-4">
        <h2 className="text-xl font-semibold mb-4">Enter your Order ID</h2>
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-sm flex flex-col gap-3"
        >
          <input
            type="text"
            value={orderId}
            onChange={(e) => setOrderId(e.target.value)}
            placeholder="Order ID"
            className="border p-2 rounded"
          />
          <button
            type="submit"
            className="bg-orange-700 text-white py-2 rounded hover:bg-orange-800"
          >
            Track Order
          </button>
        </form>
      </div>
    );
  }

  // Once orderId is available, fetch or show order info
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4">
      <h2 className="text-2xl font-bold mb-4">Tracking Order: {orderId}</h2>
      {/* Here you can fetch order info from backend using orderId */}
      <p className="text-gray-700">Order status: In Progress</p>
      <p className="text-gray-700">Estimated delivery: 20/11/2025</p>
    </div>
  );
}
