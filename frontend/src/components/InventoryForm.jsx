import { useState } from "react";

export default function InventoryForm() {
  const [sameDay, setSameDay] = useState(true);
  const [prepTime, setPrepTime] = useState("");
  const [stockStatus, setStockStatus] = useState("in-stock");
  const [day, setDay] = useState("");

  return (
    <div className="grid grid-cols-2 gap-4">
      {/* Same Day Toggle */}
      <div className="col-span-2 flex items-center mt-2">
        <label className="flex items-center cursor-pointer select-none">
          {/* Switch Container */}
          <div className="relative">
            <input
              type="checkbox"
              className="sr-only"
              checked={sameDay}
              onChange={(e) => setSameDay(e.target.checked)}
            />
            {/* Track */}
            <div
              className={`w-14 h-7 rounded-full transition-colors duration-300 ${
                sameDay ? "bg-orange-500" : "bg-gray-300"
              }`}
            ></div>
            {/* Thumb */}
            <div
              className={`absolute top-0.5 left-0.5 w-6 h-6 bg-white rounded-full shadow transform transition-transform duration-300 ${
                sameDay ? "translate-x-7" : "translate-x-0"
              }`}
            ></div>
          </div>
          {/* Label */}
          <span className="ml-3 text-gray-700 font-medium text-sm">
            Same Day Delivery
          </span>
        </label>
      </div>

      {/* Ask Days Input - only if Same Day is false */}
      {!sameDay && (
        <div className="col-span-2">
          <label className="block text-sm font-medium text-gray-700">
            Number of Days
          </label>
          <input
            type="number"
            value={day}
            onChange={(e) => setDay(e.target.value)}
            className="w-full border rounded-lg px-3 py-2"
            placeholder="Enter number of days"
          />
        </div>
      )}

      {/* Preparation Time */}
      <div className="col-span-2">
        <label className="block text-sm font-medium text-gray-700">
          Preparation Time (Hours)
        </label>
        <input
          type="number"
          className="w-full border rounded-lg px-3 py-2"
          placeholder="Enter preparation time"
          value={prepTime}
          onChange={(e) => setPrepTime(e.target.value)}
        />
      </div>

      {/* Stock Status */}
      <div className="col-span-2">
        <label className="block text-sm font-medium text-gray-700">
          Stock Status
        </label>
        <select
          value={stockStatus}
          onChange={(e) => setStockStatus(e.target.value)}
          className="w-full border rounded-lg px-3 py-2"
        >
          <option value="in-stock">in-Stock</option>
          <option value="out-of-stock">out-of-stock</option>
          <option value="pre-order">pre-order</option>
        </select>
      </div>
    </div>
  );
}
