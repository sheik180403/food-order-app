import React from "react";
import { Outlet } from "react-router-dom";

function CustomerLayout() {
  return (
    <>
      <header className="bg-[#FFFDF8]/95 backdrop-blur-sm border-b border-[#EDE4D9] sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Brand */}
            <h1 className="font-bold text-amber-700 pacifico-regular text-2xl">
              Cake Builder
            </h1>

            {/* Right Buttons */}
            <div className="flex items-center space-x-3">
              <button
                id="languageToggle"
                className="flex items-center space-x-2 px-3 py-1 rounded-full border border-gray-200 bg-white hover:bg-gray-50 transition-colors shadow-sm"
              >
                <span className="text-sm font-medium text-gray-700">EN</span>
                <i className="ri-global-line text-gray-600 text-base"></i>
              </button>
            </div>
          </div>
        </div>
      </header>
      <Outlet />
    </>
  );
}

export default CustomerLayout;
