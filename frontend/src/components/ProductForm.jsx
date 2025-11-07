import { useState } from "react";
import BasicInfoForm from "./BasicInfoForm";
import PricingForm from "./PricingForm";
import FlavorsForm from "./FlavorsForm";
import GalleryForm from "./GalleryForm";
import InventoryForm from "./InventoryForm";
import MainImageForm from "./MainImageForm";

const tabs = [
  "Basic Info",
  "Pricing & Sizes",
  "Flavors",
  "Image",
  "Gallery",
  "Inventory",
];

export default function ProductForm({ updateProduct, handleClose }) {
  const [activeTab, setActiveTab] = useState("Basic Info");

  const renderTab = () => {
    switch (activeTab) {
      case "Basic Info":
        return (
          <BasicInfoForm
            name={updateProduct.name}
            description={updateProduct.description}
            category={updateProduct.category}
          />
        );
      case "Pricing & Sizes":
        return <PricingForm variants={updateProduct.variants} />;
      case "Flavors":
        return <FlavorsForm flavor={updateProduct.flavor} />;
      case "Image":
        return <MainImageForm />;
      case "Gallery":
        return <GalleryForm />;
      case "Inventory":
        return <InventoryForm />;
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl w-full max-w-3xl space-y-7 shadow-lg">
        <div className="p-6 border-b flex justify-between items-center">
          <h2 className="text-xl font-semibold">Add New Product</h2>
          <button
            onClick={handleClose}
            className="hover:bg-gray-200 px-3 bg-linear-to-r from-orange-400 to-orange-500 text-white cursor-pointer transform hover:scale-110 py-1 rounded-full"
          >
            x
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b px-6 space-x-4 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`py-2 px-4 text-sm font-medium rounded-t-md ${
                activeTab === tab
                  ? "bg-orange-100 text-orange-600 border-b-2 border-orange-500"
                  : "text-gray-500 hover:text-orange-500"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="p-6">{renderTab()}</div>

        {/* Footer */}
        <div className="flex justify-between p-6 border-t">
          <button
            onClick={handleClose}
            className="px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-100"
          >
            Cancel
          </button>
          <button className="px-4 py-2 bg-linear-to-r from-orange-400 to-orange-500 text-white rounded-lg cursor-pointer transform hover:scale-105">
            Save Product
          </button>
        </div>
      </div>
    </div>
  );
}
