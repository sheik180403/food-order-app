import React, { useState } from "react";
import { TbWorld } from "react-icons/tb";
import { GoPerson } from "react-icons/go";
import { useDispatch, useSelector } from "react-redux";
import { toggleDirection } from "../features/customer-feat/directionSlice";
import { useTranslation } from "react-i18next";

function AdminNavbar() {
  const [isArabic, setIsArabic] = useState(false);
  const toggleLanguage = () => setIsArabic(!isArabic);
  const direction = useSelector((state) => state.direction.direction);
  const dispatch = useDispatch();

  const { t, i18n } = useTranslation();
  const changeLang = () => {
    let lang = null;
    if (direction == "ltr") {
      lang = "ar";
    } else {
      lang = "en";
    }
    i18n.changeLanguage(lang);
    dispatch(toggleDirection());
  };
  return (
    <div
      className={`z-3 ${direction}  bg-white sticky top-0 w-full flex items-center justify-between py-5 px-30 border-b-1 border-gray-200`}
    >
      <h1 className="font-bold text-amber-700 pacifico-regular text-2xl">
        {t("logo_text")}
      </h1>
      <div className="flex gap-5">
        <div
          className={` flex flex-col items-center 
        ${isArabic ? "bg-amber-50" : "bg-white"} 
        `}
        >
          <div className={`flex  items-center gap-3`}>
            <span className="text-amber-700 font-semibold text-lg">
              {direction == "ltr" ? "English" : "عربي"}
            </span>

            <label className="relative inline-flex  items-center cursor-pointer">
              <input
                type="checkbox"
                checked={direction === "rtl"}
                onChange={() => changeLang()}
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
              {direction == "ltr" ? "عربي" : "English"}
            </span>
          </div>
        </div>
        {/* <button className="bg-gradient-to-r from-[#F59E0B] to-[#D97706] hover:scale-105 text-white px-5 py-2 rounded-xl flex items-center gap-2 font-semibold transition-all duration-400">
          <GoPerson className="size-5" /> Account
        </button> */}
      </div>
    </div>
  );
}

export default AdminNavbar;
