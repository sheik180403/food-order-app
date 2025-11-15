import React, { useState } from "react";

function FlavorSelector({ onBack, flavors, flavorSelect, onContinue }) {
  const [selected, setSelected] = useState(flavorSelect);
  const [price, setPrice] = useState();

  if (!flavors) {
    return null;
  }

  return (
    <div className="text-center my-10 md:my-0  bg-[#FFFDF8] pb-10">
      <h2 className="text-2xl sm:text-3xl font-semibold text-gray-900">
        Choose Your Flavor
      </h2>
      <p className="text-gray-600 mt-2 mb-8 max-w-xl mx-auto">
        Select from our signature flavors, each crafted with the finest
        ingredients for an unforgettable taste experience.
      </p>

      {/* Flavor Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 max-w-6xl mx-auto px-4">
        {flavors.map((flavor) => (
          <div
            key={flavor.flavor}
            onClick={() => {
              setSelected(flavor.flavor);
              setPrice(flavor.price);
              window.scrollBy({
                top: window.innerHeight,
                behavior: "smooth",
              });
            }}
            className={`rounded-xl border-2 p-4 transform hover:scale-110 cursor-pointer transition-all duration-300 hover:shadow-md ${
              selected === flavor.flavor
                ? "border-amber-800 bg-amber-50"
                : "border-gray-100 bg-white hover:border-amber-300"
            }`}
          >
            <img
              src={flavor.img.imageUrl}
              alt={flavor.flavor}
              className="w-20 h-20 object-cover rounded-full mx-auto mb-3"
            />
            <h3 className="font-semibold text-gray-800">{flavor.flavor}</h3>
            <p className="text-sm text-gray-500">{flavor.description}</p>
          </div>
        ))}
      </div>

      {/* Buttons */}
      <div className="flex justify-between max-w-3xl mx-auto mt-10 px-4">
        <button
          onClick={onBack}
          className="px-5 py-2 rounded-md border border-gray-300 text-gray-700 font-medium hover:bg-gray-100 transition-colors"
        >
          Back to Size
        </button>
        <button
          disabled={!selected}
          onClick={() => onContinue?.(selected, price)}
          className={`px-6 py-2 rounded-md text-white font-medium transition-colors ${
            selected
              ? "bg-amber-800 hover:bg-amber-900"
              : "bg-gray-400 cursor-not-allowed"
          }`}
        >
          Continue to Preference
        </button>
      </div>
    </div>
  );
}

export default FlavorSelector;
