export default function PricingForm() {
  return (
    <div className="grid grid-cols-2 gap-4">
      {["6 inch Price", "8 inch Price", "10 inch Price", "12 inch Price", "Cost per Unit"].map((label, i) => (
        <div key={i}>
          <label className="block text-sm font-medium text-gray-700">{label}</label>
          <input type="number" placeholder="0.00" className="w-full border rounded-lg px-3 py-2" />
        </div>
      ))}
    </div>
  );
}
