import React, { useState } from "react";
import { Outlet } from "react-router-dom";

function CustomerLayout() {
  const [isArabic, setIsArabic] = useState(false);
  const toggleLanguage = () => setIsArabic(!isArabic);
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
            <div
              className={` flex flex-col items-center justify-center transition-all
        ${isArabic ? "bg-amber-50" : "bg-white"} 
        `}
            >
              <div className="flex items-center gap-3">
                <span className="text-amber-700 font-semibold text-lg">
                  {"English"}
                </span>

                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isArabic}
                    onChange={toggleLanguage}
                    className="sr-only peer"
                  />

                  {/* Switch Background */}
                  <div
                    className="
            w-14 h-7 rounded-full
            bg-gray-300
            peer-checked:bg-amber-700
            
            transition-all
          "
                  ></div>

                  {/* Switch Knob */}
                  <span
                    className="
            absolute left-1 top-1
            w-5 h-5 bg-white rounded-full
            transition-all 
            peer-checked:translate-x-7
          "
                  ></span>
                </label>
                <span className="text-amber-700 font-semibold text-lg">
                  {"عربي"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>
      <Outlet />
    </>
  );
}

export default CustomerLayout;
