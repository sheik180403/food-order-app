import { useState } from "react";

export default function PricingForm({ variants }) {
  const [rows, setRows] = useState(variants || []);
  const [form, setForm] = useState({ size: "", price: "", stock: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const addRow = () => {
    if (!form.size || !form.price || !form.stock) return;
    setRows([...rows, form]);
    setForm({ size: "", price: "", stock: "" });
  };

  const removeRow = (index) => {
    setRows(rows.filter((_, i) => i !== index));
  };

  console.log(rows);

  return (
    <div>
      {/* Input Fields */}
      <div className="grid grid-cols-3 gap-4 mb-4">
        {["Size", "Price", "Stock"].map((label, i) => (
          <div key={i}>
            <label className="block text-sm font-medium text-gray-700">
              {label}
            </label>
            <input
              type={label === "Price" || label === "Stock" ? "number" : "text"}
              name={label.toLowerCase()}
              value={form[label.toLowerCase()]}
              onChange={handleChange}
              placeholder={
                label === "Price" || label === "Stock"
                  ? "0"
                  : "Enter size in KG"
              }
              className="w-full border rounded-lg px-3 py-2"
            />
          </div>
        ))}
      </div>

      {/* Add Button */}
      <button
        onClick={addRow}
        className="mb-4 px-6 py-2 bg-linear-to-r from-orange-400 to-orange-500 cursor-pointer transform hover:scale-105 text-white rounded-[7px]"
      >
        Add
      </button>

      {/* Display Added Rows */}
      {rows.length > 0 && (
        <table className="w-full border">
          <thead>
            <tr>
              <th className="border px-2 py-1">Size</th>
              <th className="border px-2 py-1">Price</th>
              <th className="border px-2 py-1">Stock</th>
              <th className="border px-2 py-1">Action</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, index) => (
              <tr key={index}>
                <td className="border px-2 text-center py-1">{row.size}</td>
                <td className="border px-2 text-center py-1">{row.price}</td>
                <td className="border px-2 text-center py-1">{row.stock}</td>
                <td className="border px-2 text-center py-1">
                  <button
                    onClick={() => removeRow(index)}
                    className="px-2 py-1 bg-red-500 text-white rounded"
                  >
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
