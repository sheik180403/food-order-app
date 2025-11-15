import React, { useState } from "react";

const CakeSizeSelector = ({ onContinue, cakeSelected, cakeSizes }) => {
  const [selected, setSelected] = useState(cakeSelected);
  const [price, setPrice] = useState();

  //   console.log(selected);

  if (!cakeSizes) return null;

  return (
    <div className="text-center my-10 md:my-0 bg-[#FFFDF8] ">
      <h2 className="text-2xl sm:text-3xl font-semibold text-gray-900">
        Choose Your Cake Size
      </h2>
      <p className="text-gray-600 mt-2 mb-8">
        Select the perfect size for your celebration. All our cakes are freshly
        baked with premium ingredients.
      </p>

      {/* Cake Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-5xl mx-auto px-4">
        {cakeSizes.map((cake) => (
          <div
            key={cake.size}
            onClick={() => {
              setSelected(cake.size);
              setPrice(cake.price);
              window.scrollBy({
                top: window.innerHeight,
                behavior: "smooth",
              });
            }}
            className={`rounded-2xl border-2 transform hover:scale-110  transition-all duration-300 cursor-pointer overflow-hidden ${
              selected === cake.size
                ? "border-amber-800 bg-amber-50 shadow-md"
                : "border-gray-200 hover:border-amber-300 bg-white"
            }`}
          >
            <img
              src={cake.img.imageUrl}
              alt={cake.name}
              className="w-full h-60 object-cover"
            />
            <div className="p-4">
              <h3 className="text-lg font-semibold text-gray-800">
                {cake.size}
              </h3>
              <p className="text-gray-500 text-sm">{cake.description}</p>
              <p className="mt-3 text-lg font-semibold text-amber-800">
                ${cake.price}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Continue Button */}
      <div className="mt-10">
        <button
          disabled={!selected}
          onClick={() => onContinue?.(selected, price)}
          className={`px-6 py-2.5 rounded-md text-white font-medium transition-colors ${
            selected
              ? "bg-amber-800 hover:bg-amber-900"
              : "bg-gray-400 cursor-not-allowed"
          }`}
        >
          Continue to Flavors
        </button>
      </div>
    </div>
  );
};

export default CakeSizeSelector;
