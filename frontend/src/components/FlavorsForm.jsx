import { useState } from "react";

export default function FlavorsForm({ flavor }) {
  const [flavors, setFlavors] = useState([
    "Chocolate",
    "Vanilla",
    "Strawberry",
    "Red Velvet",
    "Butterscotch",
    "Black Forest",
    "White Forest",
    "Coffee",
    "Fruit",
    "Mango",
    "Pineapple",
    "Blueberry",
    "Caramel",
  ]);

  const [selected, setSelected] = useState(flavor || []);
  console.log(selected);
  const toggleFlavor = (flavor) => {
    setSelected((prev) =>
      prev.includes(flavor)
        ? prev.filter((f) => f !== flavor)
        : [...prev, flavor]
    );
  };

  return (
    <div className="space-y-3">
      <h3 className="font-medium text-gray-700">Available Flavors</h3>
      <div className="grid grid-cols-2 gap-3">
        {flavors.map((f) => (
          <label key={f} className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={selected.includes(f)}
              onChange={() => toggleFlavor(f)}
              className="text-pink-500"
            />
            <span>{f}</span>
          </label>
        ))}
      </div>
      {/* <button className="mt-4 px-3 py-2 bg-pink-100 text-pink-600 rounded-lg hover:bg-pink-200">
        + Add Flavor
      </button> */}
    </div>
  );
}
