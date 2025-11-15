import React, { useState } from "react";

function DecorationSelector({
  onBack,
  decorations,
  selectedDecoration,
  onContinue,
}) {
  const [selected, setSelected] = useState(selectedDecoration);
  const [price, setPrice] = useState();

  if (!decorations) return null;

  return (
    <div className="text-center my-10 md:my-10 bg-[#FFFDF8] pb-10">
      <h2 className="text-2xl sm:text-3xl font-semibold text-gray-900">
        Choose Your Decoration
      </h2>
      <p className="text-gray-600 mt-2 mb-8 max-w-xl mx-auto">
        Select from elegant decoration styles to make your cake truly special.
      </p>

      {/* Decoration Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-5xl mx-auto px-4">
        {decorations.map((item) => (
          <div
            key={item.decoration}
            onClick={() => {
              setSelected(item.decoration);
              setPrice(item.price);
              window.scrollBy({
                top: window.innerHeight,
                behavior: "smooth",
              });
            }}
            className={`rounded-xl transform hover:scale-110 border-2 p-5 cursor-pointer transition-all duration-300 hover:shadow-md ${
              selected === item.decoration
                ? "border-amber-800 bg-amber-50"
                : "border-gray-100 bg-white hover:border-amber-300"
            }`}
          >
            <img
              src={item.img.imageUrl}
              alt={item.decoration}
              className="w-full h-52 object-contain mx-auto mb-4 "
            />
            <h3 className="font-semibold text-gray-800 text-lg">
              {item.decoration}
            </h3>
            <p className="text-sm text-gray-500">{item.description}</p>
            <p className="text-sm font-medium text-amber-800 mt-2">
              + ₹{item.price}
            </p>
          </div>
        ))}
      </div>

      {/* Navigation Buttons */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-0 max-w-3xl mx-auto mt-10 px-4">
        <button
          onClick={onBack}
          className="w-full sm:w-auto px-5 py-2 rounded-md border border-gray-300 text-gray-700 font-medium hover:bg-gray-100 transition-colors"
        >
          Back to Preference
        </button>

        <button
          disabled={!selected}
          onClick={() => onContinue?.(selected, price)}
          className={`w-full sm:w-auto px-6 py-2 rounded-md text-white font-medium transition-colors ${
            selected
              ? "bg-amber-800 hover:bg-amber-900"
              : "bg-gray-400 cursor-not-allowed"
          }`}
        >
          Continue to Next Step
        </button>
      </div>
    </div>
  );
}

export default DecorationSelector;
