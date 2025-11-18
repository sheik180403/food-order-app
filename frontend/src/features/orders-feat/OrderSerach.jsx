import { useState, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";

export default function OrderSearch({ orders, query, onSelect, changeQuery }) {
  const [suggestions, setSuggestions] = useState(orders);
  const [currentSearch, setCurretSearch] = useState("");
  const searchRef = useRef(null);
  const { t, i18n } = useTranslation();

  const handleChange = (e) => {
    const value = e.target.value;
    setCurretSearch(value);
    changeQuery(value);

    if (value.trim() === "") {
      setSuggestions([]);
    } else {
      const filtered = orders.filter(
        (order) =>
          order.orderId.toLowerCase().includes(value.toLowerCase()) ||
          order.customer?.name?.toLowerCase().includes(value.toLowerCase())
      );
      setSuggestions(filtered.slice(0, 5)); // show only top 5 results
    }
  };

  const handleSelect = (order) => {
    onSelect(order._id);
    setSuggestions([]);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setSuggestions([]);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  const inputFocus = () => {
    // console.log(currentSearch);
    changeQuery("");
    // changeQuery(currentSearch);
    // if (currentSearch.trim() === "") {
    //   setSuggestions([]);
    // } else {
    //   const filtered = orders.filter(
    //     (order) =>
    //       order.orderId.toLowerCase().includes(currentSearch.toLowerCase()) ||
    //       order.customer?.name
    //         ?.toLowerCase()
    //         .includes(currentSearch.toLowerCase())
    //   );
    //   setSuggestions(filtered.slice(0, 5)); // show only top 5 results
    // }
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case "confirmed":
        return "bg-blue-100 text-blue-700";
      case "in-progress":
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
    <div className="relative w-full sm:w-[500px]" ref={searchRef}>
      <input
        type="text"
        placeholder={t("search_placeholder")}
        value={query}
        onChange={handleChange}
        onFocus={inputFocus}
        className="border px-3 py-2 rounded-lg text-sm w-full focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm transition-all"
      />

      {suggestions.length > 0 && (
        <ul className="absolute z-10 bg-white border rounded-lg mt-1 w-full shadow-lg max-h-60 overflow-auto animate-fade-in">
          {suggestions.map((order, i) => (
            <li
              key={order._id || i}
              onClick={() => handleSelect(order)}
              className="px-3 py-2 text-sm cursor-pointer hover:bg-blue-50 transition-all duration-200 ease-in-out flex justify-between items-center"
            >
              {/* Left: Order ID + Customer Info */}
              <div className="flex flex-col">
                <span className="font-medium text-gray-800">
                  {order.orderId}
                </span>
                <span className="text-gray-600 text-xs mt-0.5">
                  {order.customer?.name || "Unknown"} •{" "}
                  <span className="text-gray-500">
                    {order.customer?.phone || "N/A"}
                  </span>
                </span>
              </div>

              {/* Right: Status badge */}
              <span
                className={`text-xs px-2 py-1 rounded-full font-medium ${getStatusColor(
                  order.status
                )}`}
              >
                {order.status}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
