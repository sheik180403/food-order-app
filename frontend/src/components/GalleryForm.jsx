import React, { useRef, useState } from "react";

export default function GalleryForm() {
  const [images, setImages] = useState([]);
  const fileInputRef = useRef(null);

  // Handle when user selects files
  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);

    // Prevent adding more than 5 images
    if (images.length >= 5) return;

    const allowedCount = 5 - images.length;
    const selected = files.slice(0, allowedCount);

    const newImages = selected.map((file) => ({
      id: URL.createObjectURL(file),
      file,
    }));

    setImages((prev) => [...prev, ...newImages]);
  };

  // Open file dialog when button clicked
  const handleChooseClick = () => {
    fileInputRef.current.click();
  };

  // Delete selected image
  const handleDelete = (id) => {
    setImages((prev) => prev.filter((img) => img.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:bg-pink-50 transition">
        <p className="text-gray-500">Drop images here or click to upload</p>
        <p className="text-sm text-gray-400 mt-1">PNG, JPG up to 10MB each</p>

        <button
          onClick={handleChooseClick}
          disabled={images.length >= 5}
          className={`mt-3 px-4 py-2 rounded-lg text-white ${
            images.length >= 5
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-pink-500 hover:bg-pink-600"
          }`}
        >
          {images.length >= 5 ? "Max 5 Images Reached" : "Choose Files"}
        </button>

        <input
          type="file"
          accept="image/*"
          multiple
          ref={fileInputRef}
          onChange={handleFileChange}
          className="hidden"
        />
      </div>

      {images.length > 0 && (
        <div className="flex flex-wrap gap-4">
          {images.map((img) => (
            <div
              key={img.id}
              className="relative w-24 h-24 border rounded-lg overflow-hidden"
            >
              <img
                src={img.id}
                alt="Preview"
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => handleDelete(img.id)}
                className="absolute top-1 right-1 bg-red-500 text-white rounded-full px-1 text-xs hover:bg-red-600"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
