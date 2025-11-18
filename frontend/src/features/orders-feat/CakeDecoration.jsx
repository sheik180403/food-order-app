import React, { useState } from "react";
import {
  AlertDialog,
  AlertDialogContent,
} from "../../components/ui/alert-dialog";
import { RiDeleteBin6Line } from "react-icons/ri";
import { CiEdit } from "react-icons/ci";
import ConfirmDelete from "../../components/ConfirmDelete";
import { v4 as uuidv4 } from 'uuid';

function CakeFlavor() {

  const [isEditing, setIsEditing] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [decorations, setDecorations] = useState([]);
  const [buttonLabel, setButtonLabel] = useState("Add New");
  const [decorationInfo, setDecorationInfo] = useState({
    id: uuidv4(),
    name: "",
    price: "",
    description: "",
    sku: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setDecorationInfo((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    if(decorationInfo.name.trim() === "" || decorationInfo.price.trim() === "" || decorationInfo.description.trim() === "" || decorationInfo.sku.trim() === ""){
      alert("Please fill in all fields.");
      return;
    }
    setDecorations((prev) => [...prev, decorationInfo]);
    setDecorationInfo({
      id: uuidv4(),
      name: "",
      price: "",
      description: "",
      sku: "",
    });
    setIsEditing(false);
  };

  const handleDelete = (id) => {
    setDeletingId(id);
    setIsDeleting(true);
  }

  const handleConfirmDelete = () => {
    setDecorations((prev) =>
      prev.filter((size) => size.id !== deletingId)
    );
    setIsDeleting(false);
    setDeletingId(null);
  }

  const handleEdit = (size) => {
    setIsEditing(true);
     setDecorationInfo(size);
     setButtonLabel("Update");
  } 

  const handleCancelEdit = () => {
    setIsEditing(false);
    setDecorationInfo({
      id: uuidv4(),
      name: "",
      price: "",
      description: "",
      sku: "",
    });
    setButtonLabel("Add New");
  };

  const updateData = () => {
      setDecorations((prev) => prev.map((size) => size.id === decorationInfo.id ? decorationInfo : size));
      handleCancelEdit();
  };

  return (
    <div className="py-4 bg-gray-50 rounded-xl border border-gray-200">
      <header className="flex justify-between items-center mb-3 mx-3">
        <h1 className="font-semibold text-md">Cake Decorations</h1>
        <button
          onClick={() => setIsEditing(true)}
          className="px-4 py-3 bg-amber-600 text-sm font-semibold rounded-2xl text-white"
        >
          Add New
        </button>
      </header>

      <hr className="border border-gray-200"/>

      <section className="grid grid-cols-3">
        {decorations.map((size, i) => (
          <div key={size.id} className="space-y-3 border p-4 rounded-lg bg-white m-3">
            <div className="flex justify-between items-center">
              <div className="flex justify-between items-center gap-3">
                <h1 className="font-semibold">{size.name}</h1>
                <p className="font-semibold text-lg text-amber-600">${size.price}</p>
              </div>
              <div className="flex justify-between items-center gap-5">
                <button onClick={()=>handleEdit(size)}><CiEdit className="text-green-400 size-5 hover:text-green-600"/></button>
                <button onClick={() => handleDelete(size.id)}><RiDeleteBin6Line className="text-red-400 size-5 hover:text-red-600"/></button>
              </div>
            </div>
            <div className="text-sm text-gray-500">
              <p>Serves {size.description} people</p>
              <p>SKU: {size.sku}</p>
            </div>
          </div>
        ))}
      </section>
       
       {isDeleting && <ConfirmDelete handleConfirmDelete={handleConfirmDelete} isDeleting={isDeleting} value={"Decoration"} setIsDeleting={setIsDeleting}/>}

      <AlertDialog open={isEditing}>
        <AlertDialogContent>
          <div className="flex justify-between items-center">
            <h1>Add New Cake Decorations</h1>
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
                Decoration Name
              </label>
              <input
                required
                value={decorationInfo.name}
                onChange={handleInputChange}
                name="name"
                className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-200"
                placeholder="e.g. Chocolate"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Price ($)
              </label>
              <input
                required
                value={decorationInfo.price}
                onChange={handleInputChange}
                name="price"
                type="number"
                className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-200"
                placeholder="e.g. 50"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Description
              </label>
              <input
                required
                value={decorationInfo.description}
                onChange={handleInputChange}
                name="description"
                className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-200"
                placeholder="e.g. Classic chocolate flavor"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                SKU
              </label>
              <input
                required
                value={decorationInfo.sku}
                onChange={handleInputChange}
                name="sku"
                className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-200"
                placeholder="e.g. vanilla"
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

              { buttonLabel === "Add New" ? (<button
                onClick={handleSave}
                type="button"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium bg-green-500 text-white hover:bg-green-600"
              >
                Save
              </button>)
              :(<button
                onClick={updateData}
                type="button"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium bg-green-500 text-white hover:bg-green-600"
              >
                Update
              </button>)}
            </div>
          </div>
        </AlertDialogContent>
      </AlertDialog>


    </div>
  );
}

export default CakeFlavor;
