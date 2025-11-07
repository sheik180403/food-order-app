import ProductForm from "../../components/ProductForm";
import SearchBar from "../../components/SearchBar";
import InnerNav from "../../components/InnerNav";
import ProductStats from "../../features/product-feat/ProductStats";
import React, { useState } from "react";
import InputFilter from "../../components/InputFilter";

function ProductHome() {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpen = () => {
    setIsOpen(true);
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  const product = {
    name: "Chocolate Truffle Cake",
    category: "Birthday",
    description:
      "Rich and moist chocolate truffle cake with layers of creamy ganache, perfect for birthdays and celebrations.",
    flavor: ["Chocolate", "Fruit"],
    isEggless: true,

    variants: [
      {
        size: "0.5kg",
        price: 499,
        stock: 10,
      },
      {
        size: "1kg",
        price: 899,
        stock: 5,
      },
    ],

    stockStatus: "in-stock",
    discount: 10,
    tags: ["birthday", "chocolate", "best-seller"],

    mainImage: {
      imageUrl:
        "https://res.cloudinary.com/demo/image/upload/v1730967332/cakes/choco-truffle-main.jpg",
      publicId: "cakes/choco-truffle-main",
    },
    galleryImages: [
      {
        imageUrl:
          "https://res.cloudinary.com/demo/image/upload/v1730967332/cakes/choco-truffle-1.jpg",
        publicId: "cakes/choco-truffle-1",
      },
      {
        imageUrl:
          "https://res.cloudinary.com/demo/image/upload/v1730967332/cakes/choco-truffle-2.jpg",
        publicId: "cakes/choco-truffle-2",
      },
    ],

    customizableMessage: true,

    delivery: {
      sameDay: true,
      preparationTime: "2 hours",
      deliveryCharge: 49,
      estimatedDays: 1,
    },
  };

  return (
    <div>
      <InnerNav
        title={"Product Management"}
        description={
          "Manage your bakery products, track inventory, and organize your catalog efficiently."
        }
      />

      <ProductStats />
      <div className="bg-white w-[96%] mx-auto rounded-2xl p-3">
        <div className="flex items-center justify-evenly gap-4 mt-6 mb-4">
          <SearchBar />
          <InputFilter />
          <InputFilter />
          <InputFilter />
          <button
            onClick={handleOpen}
            className="px-4 py-2 bg-linear-to-r from-orange-400 to-orange-600 text-white rounded-xl hover:opacity-90 text-sm font-semibold"
          >
            + Add Product
          </button>

          {isOpen && (
            <ProductForm updateProduct={product} handleClose={handleClose} />
          )}
        </div>
      </div>
    </div>
  );
}

export default ProductHome;
