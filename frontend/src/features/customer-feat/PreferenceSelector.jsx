import React, { useState } from "react";

function PreferenceSelector({
  onBack,
  preferences,
  selectedPreference,
  onContinue,
}) {
  const [selected, setSelected] = useState(selectedPreference);
  const [price, setPrice] = useState();
  //   console.log(selected, preferenceSelect);

  if (!preferences) {
    return null;
  }

  return (
    <div className="text-center my-10 md:my-10 bg-[#FFFDF8] pb-10">
      <h2 className="text-2xl sm:text-3xl font-semibold text-gray-900">
        Choose Your Preference
      </h2>
      <p className="text-gray-600 mt-2 mb-8 max-w-xl mx-auto">
        Select your cake type based on your preference — with egg or eggless.
      </p>

      {/* Preference Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-6 max-w-4xl mx-auto px-4">
        {preferences.map((pref) => (
          <div
            key={pref.preference}
            onClick={() => {
              setSelected(pref.preference);
              setPrice(pref.price);
              window.scrollBy({
                top: window.innerHeight,
                behavior: "smooth",
              });
            }}
            className={`rounded-xl border-2 transform hover:scale-110 p-5 cursor-pointer transition-all duration-300 hover:shadow-md ${
              selected === pref.preference
                ? "border-amber-800 bg-amber-50"
                : "border-gray-100 bg-white hover:border-amber-300"
            }`}
          >
            <img
              src={pref.img.imageUrl}
              alt={pref.preference}
              className="w-24 h-24 object-cover rounded-full mx-auto mb-3"
            />
            <h3 className="font-semibold text-gray-800">{pref.preference}</h3>
            <p className="text-sm text-gray-500">{pref.description}</p>
            <p className="text-sm font-medium text-amber-800 mt-1">
              + ₹{pref.price}
            </p>
          </div>
        ))}
      </div>

      {/* Buttons */}
      <div className="flex justify-between max-w-3xl mx-auto mt-10 px-4">
        <button
          onClick={onBack}
          className="px-5 py-2 rounded-md border border-gray-300 text-gray-700 font-medium hover:bg-gray-100 transition-colors"
        >
          Back to Flavor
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
          Continue to Decoration
        </button>
      </div>
    </div>
  );
}

export default PreferenceSelector;
