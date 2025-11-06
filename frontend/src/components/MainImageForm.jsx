import React, { useRef, useState } from "react";

export default function SingleImageForm() {
  const [image, setImage] = useState(null);
  const fileInputRef = useRef(null);

  // Handle when user selects a file
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const newImage = {
      id: URL.createObjectURL(file),
      file,
    };

    setImage(newImage); // Replace previous image (only one allowed)
  };

  // Open file dialog when button clicked
  const handleChooseClick = () => {
    fileInputRef.current.click();
  };

  // Delete selected image
  const handleDelete = () => {
    setImage(null);
  };

  return (
    <div className="space-y-6">
      <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:bg-pink-50 transition">
        <p className="text-gray-500">Drop image here or click to upload</p>
        <p className="text-sm text-gray-400 mt-1">PNG, JPG up to 10MB</p>

        <button
          onClick={handleChooseClick}
          disabled={image}
          className={`mt-3 px-4 py-2 ${image ? "bg-gray-400 cursor-not-allowed" : "bg-pink-500 hover:bg-pink-600"} text-white rounded-lg`}
        >
          {image ? "Max 1 Image" : "Choose Image"}
        </button>

        <input
          type="file"
          accept="image/*"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="hidden"
        />
      </div>

      {image && (
        <div className="relative w-32 h-32 border rounded-lg overflow-hidden">
          <img
            src={image.id}
            alt="Preview"
            className="w-full h-full object-cover"
          />
          <button
            onClick={handleDelete}
            className="absolute top-1 right-1 bg-red-500 text-white rounded-full px-2 text-xs hover:bg-red-600"
          >
            ×
          </button>
        </div>
      )}
    </div>
  );
}
