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

  return (
    <div>
      <InnerNav
        title={"Product Management"}
        description={"Manage your bakery products, track inventory, and organize your catalog efficiently."}/>

      <ProductStats />
      <div className="bg-white w-[96%] mx-auto rounded-2xl p-3">
        <div className="flex items-center justify-evenly gap-4 mt-6 mb-4">
          <SearchBar/>
          <InputFilter/>
          <InputFilter/>
          <InputFilter/>
          <button
            onClick={handleOpen}
            className="px-4 py-2 bg-linear-to-r from-orange-400 to-orange-600 text-white rounded-xl hover:opacity-90 text-sm font-semibold"
          >
            + Add Product
          </button>

          {isOpen && <ProductForm handleClose={handleClose}/>}

        </div>
      </div>
    </div>
  );
}

export default ProductHome;
