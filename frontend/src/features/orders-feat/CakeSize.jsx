import React, { useRef, useState } from "react";
import {
  AlertDialog,
  AlertDialogContent,
} from "../../components/ui/alert-dialog";
import { RiDeleteBin6Line } from "react-icons/ri";
import { CiEdit } from "react-icons/ci";
import ConfirmDelete from "../../components/ConfirmDelete";
import { v4 as uuidv4 } from "uuid";
import { FcAddImage } from "react-icons/fc";

function CakeSize() {
  const [isEditing, setIsEditing] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [sizes, setSizes] = useState([]);
  const [buttonLabel, setButtonLabel] = useState("Add New");
  const [imagePreview, setImagePreview] = useState(null);
  const [sizeInfo, setSizeInfo] = useState({
    id: uuidv4(),
    name: "",
    price: "",
    servingCapacity: "",
    sku: "",
  });
  const fileInputRef = useRef(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setSizeInfo((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    if (
      sizeInfo.name.trim() === "" ||
      sizeInfo.price.trim() === "" ||
      sizeInfo.servingCapacity.trim() === "" ||
      sizeInfo.sku.trim() === ""
    ) {
      alert("Please fill in all fields.");
      return;
    }
    setSizes((prev) => [...prev, sizeInfo]);
    setSizeInfo({
      id: uuidv4(),
      name: "",
      price: "",
      servingCapacity: "",
      sku: "",
    });
    setIsEditing(false);
  };

  const handleDelete = (id) => {
    setDeletingId(id);
    setIsDeleting(true);
  };

  const handleConfirmDelete = () => {
    setSizes((prev) => prev.filter((size) => size.id !== deletingId));
    setIsDeleting(false);
    setDeletingId(null);
  };

  const handleEdit = (size) => {
    setIsEditing(true);
    setSizeInfo(size);
    setButtonLabel("Update");
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setSizeInfo({
      id: uuidv4(),
      name: "",
      price: "",
      servingCapacity: "",
      sku: "",
    });
    setButtonLabel("Add New");
  };

  const updateData = () => {
    setSizes((prev) =>
      prev.map((size) => (size.id === sizeInfo.id ? sizeInfo : size))
    );
    handleCancelEdit();
  };

  return (
    <div className="py-4 bg-gray-50 rounded-xl border border-gray-200">
      <header className="flex justify-between items-center mb-3 mx-3">
        <h1 className="font-semibold text-md">Cake Sizes</h1>
        <button
          onClick={() => setIsEditing(true)}
          className="px-4 py-3 bg-amber-600 text-sm font-semibold rounded-2xl text-white"
        >
          Add New
        </button>
      </header>

      <hr className="border border-gray-200" />

      <section className="grid grid-cols-3">
        {sizes.map((size, i) => (
          <div
            key={size.id}
            className="space-y-3 border p-4 rounded-lg bg-white m-3"
          >
            <div className="flex justify-between items-center">
              <div className="flex justify-between items-center gap-3">
                <h1 className="font-semibold">{size.name}</h1>
                <p className="font-semibold text-lg text-amber-600">
                  ${size.price}
                </p>
              </div>
              <div className="flex justify-between items-center gap-5">
                <button onClick={() => handleEdit(size)}>
                  <CiEdit className="text-green-400 size-5 hover:text-green-600" />
                </button>
                <button onClick={() => handleDelete(size.id)}>
                  <RiDeleteBin6Line className="text-red-400 size-5 hover:text-red-600" />
                </button>
              </div>
            </div>
            <div className="text-sm text-gray-500">
              <p>Serves {size.servingCapacity} people</p>
              <p>SKU: {size.sku}</p>
            </div>
          </div>
        ))}
      </section>

      {isDeleting && (
        <ConfirmDelete
          handleConfirmDelete={handleConfirmDelete}
          isDeleting={isDeleting}
          value={"Size"}
          setIsDeleting={setIsDeleting}
        />
      )}

      <AlertDialog open={isEditing}>
        <AlertDialogContent>
          <div className="flex justify-between items-center">
            <h1>Add New Cake Size</h1>
            <button
              onClick={() => setIsEditing(false)}
              className="hover:bg-red-400 px-3 py-2 rounded-full"
            >
              x
            </button>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Size Name
              </label>
              <input
                required
                value={sizeInfo.name}
                onChange={handleInputChange}
                name="name"
                className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-200"
                placeholder="Medium"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Price ($)
              </label>
              <input
                required
                value={sizeInfo.price}
                onChange={handleInputChange}
                name="price"
                type="number"
                className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-200"
                placeholder="50"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Serving Capacity
              </label>
              <input
                required
                value={sizeInfo.servingCapacity}
                onChange={handleInputChange}
                name="servingCapacity"
                className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-200"
                placeholder="Serves 12-15 people"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                SKU
              </label>
              <input
                required
                value={sizeInfo.sku}
                onChange={handleInputChange}
                name="sku"
                className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-200"
                placeholder="Medium"
              />
            </div>

            <div className="w-[40%]">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Add Image
              </label>

              <div className="flex items-center gap-4">
                <div
                  onClick={() => fileInputRef.current.click()}
                  className="border border-dashed rounded-xl py-5 px-5 flex justify-center items-center cursor-pointer"
                >
                  <FcAddImage className="size-7" />
                </div>

                {imagePreview && (
                  <div className="relative w-20 h-20">
                    <img
                      src={imagePreview}
                      alt="preview"
                      className="w-full h-full object-cover rounded-lg border"
                    />

                    {/* Delete X button */}
                    <button
                      onClick={() => setImagePreview(null)}
                      className="absolute -top-2 -right-2 bg-white border rounded-full w-6 h-6 flex items-center justify-center text-red-500 font-bold shadow"
                    >
                      ×
                    </button>
                  </div>
                )}
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files[0];
                  if (file) {
                    setImagePreview(URL.createObjectURL(file));
                  }
                }}
              />
            </div>

            <div className="pt-3 flex items-center justify-end space-x-3">
              <button
                onClick={handleCancelEdit}
                type="button"
                className="inline-flex items-center gap-2 px-4 py-2 border rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>

              {buttonLabel === "Add New" ? (
                <button
                  onClick={handleSave}
                  type="button"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium bg-green-500 text-white hover:bg-green-600"
                >
                  Save
                </button>
              ) : (
                <button
                  onClick={updateData}
                  type="button"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium bg-green-500 text-white hover:bg-green-600"
                >
                  Update
                </button>
              )}
            </div>
          </div>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

export default CakeSize;
