export default function BasicInfoForm() {
  const category = [
    "Cake",
    "Birthday",
    "Wedding",
    "Anniversary",
    "Engagement",
    "Baby Shower",
    "Corporate",
    "Valentine",
    "Mother's Day",
    "Father's Day",
    "Christmas",
    "New Year",
    "Other",
  ];
  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700">
          Product Name
        </label>
        <input
          type="text"
          placeholder="Enter product name"
          className="w-full border rounded-lg px-3 py-2"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">
          Description
        </label>
        <textarea
          placeholder="Detailed product description"
          className="w-full border rounded-lg px-3 py-2 h-20"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">
          Category
        </label>
        <select className="w-full border  rounded-lg px-3 py-2">
          {category.map((opt, id) => (
            <option key={id}>{opt}</option>
          ))}
        </select>
      </div>
    </div>
  );
}
